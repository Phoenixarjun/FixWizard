import logging
from src.telemetry.timeline import timeline

import os
from typing import Dict, Any
from src.graph.state import AgentState
from src.utils.model_selector import get_llm, search_web
from src.utils.file_ops import write_file, get_project_files
from src.memory.faiss_store import FAISSStore
from src.utils.retry import retry_with_backoff
from langchain_core.prompts import ChatPromptTemplate

logger = logging.getLogger(__name__)

class Analyst:
    """
    Analyst Agent: Context gathering and root cause analysis.
    """
    def __init__(self):
        self.llm = get_llm(temperature=0.1)
        try:
            self.store = FAISSStore()
        except Exception as e:
            logger.warning(f"Failed to initialize FAISS memory: {e}. Analyst will run in degraded mode.")
            self.store = None

    @retry_with_backoff(retries=2)
    def run(self, state: AgentState) -> Dict[str, Any]:
        timeline.add_event("Analyst", "start")
        logger.info("Analyst Agent invoked")
        
        if isinstance(state, dict):
            user_request = state.get("user_request", "")
            plan = state.get("plan", "")
        else:
            user_request = state.user_request
            plan = state.plan
        
        try:
            # 1. Gather Context
            # Get list of files
            files = get_project_files(".")
            file_list_str = "\n".join(files[:50]) # Limit to 50 files for context window
            
            # Search FAISS for relevant snippets
            context_snippets = ""
            if self.store:
                try:
                    hits = self.store.search(user_request, k=3)
                    context_snippets = "\n\n".join([str(h) for h in hits])
                except Exception as e:
                    logger.error(f"Memory retrieval failed: {e}")
            
            # Optional: SerpAPI Search if it looks like an error
            web_context = ""
            if "error" in user_request.lower() or "exception" in user_request.lower():
                try:
                    web_context = search_web(user_request)
                except Exception as e:
                    logger.error(f"Web search failed: {e}")
                
            # 2. Analyze
            prompt = ChatPromptTemplate.from_template(
                "You are a Senior Systems Analyst.\n"
                "User Request: {request}\n"
                "Plan: {plan}\n"
                "Project Files: {files}\n"
                "Code Context: {context}\n"
                "Web Search Context: {web_context}\n\n"
                "Perform a root cause analysis or implementation strategy analysis. "
                "Identify the specific files that need to be modified. "
                "Return a structured analysis in Markdown, ending with a list of 'Relevant Files:'."
            )
            
            response = self.llm.invoke(prompt.format(
                request=user_request, 
                plan=plan, 
                files=file_list_str, 
                context=context_snippets,
                web_context=web_context
            ))
            analysis = response.content
            
            # Extract relevant files (naive parsing)
            relevant_files = []
            if "Relevant Files:" in analysis:
                files_section = analysis.split("Relevant Files:")[-1]
                for line in files_section.splitlines():
                    if line.strip() and not line.startswith("#"):
                        relevant_files.append(line.strip().strip("- "))
            
            # Save analysis
            write_file(os.path.join("src", "memory", "analysis.md"), analysis)
            
            logger.info("Analysis completed.")
            return {
                "analysis": analysis,
                "relevant_files": relevant_files,
                "status": "coding"
            }

        except Exception as e:
            logger.error(f"Analyst failed: {e}")
            return {
                "analysis": "Analysis failed due to internal error.",
                "status": "error",
                "message": str(e)
            }

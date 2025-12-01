import logging
import os
from src.telemetry.timeline import timeline
from typing import Dict, Any
from src.graph.state import AgentState
from src.utils.model_selector import get_llm
from src.utils.file_ops import write_file, read_file
from src.utils.diff_utils import generate_diff
from src.memory.faiss_store import FAISSStore
from src.utils.retry import retry_with_backoff
from langchain_core.prompts import ChatPromptTemplate

logger = logging.getLogger(__name__)

class Coder:
    """
    Coder Agent: Writes patches/diffs using the selected LLM.
    """
    def __init__(self):
        self.llm = get_llm(temperature=0.0) # Low temp for deterministic code
        try:
            self.store = FAISSStore()
        except Exception:
            self.store = None

    @retry_with_backoff(retries=2)
    def run(self, state: AgentState) -> Dict[str, Any]:
        timeline.add_event("Coder", "start")
        logger.info("Coder Agent invoked")
        
        if isinstance(state, dict):
            user_request = state.get("user_request", "")
            analysis = state.get("analysis", "")
            relevant_files = state.get("relevant_files", [])
            plan = state.get("plan", "")
        else:
            user_request = state.user_request
            analysis = state.analysis
            relevant_files = state.relevant_files
            plan = state.plan
        
        try:
            # For simplicity, we pick the first relevant file to modify
            # In a real system, we'd handle multiple files
            target_file = relevant_files[0] if relevant_files else "src/main.py"
            
            # Read current content
            try:
                current_content = read_file(target_file)
            except Exception:
                current_content = ""
            
            # Generate Code
            prompt = ChatPromptTemplate.from_template(
                "You are a Senior Software Engineer.\n"
                "User Request: {request}\n"
                "Plan: {plan}\n"
                "Analysis: {analysis}\n"
                "Target File: {file}\n"
                "Current Content:\n```\n{content}\n```\n\n"
                "Rewrite the file content to implement the requested changes. "
                "Return ONLY the full new file content inside a code block."
            )
            
            response = self.llm.invoke(prompt.format(
                request=user_request, 
                plan=plan,
                analysis=analysis, 
                file=target_file, 
                content=current_content
            ))
            
            new_content = response.content.replace("```python", "").replace("```", "").strip()
            
            # Calculate Diff
            diff = generate_diff(current_content, new_content, target_file)
            
            # Save File
            write_file(target_file, new_content)
            
            # Update Memory
            if self.store:
                self.store.add_documents([new_content], [{"source": target_file}])
            
            logger.info("Coding completed. Generated patch.")
            return {
                "patch": diff,
                "modified_files": [target_file],
                "status": "testing"
            }

        except Exception as e:
            logger.error(f"Coder failed: {e}")
            return {
                "patch": "",
                "status": "error",
                "message": str(e)
            }

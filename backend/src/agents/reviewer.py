import logging
from src.telemetry.timeline import timeline
from typing import Dict, Any
from src.graph.state import AgentState
from src.utils.model_selector import get_llm, search_web
from src.utils.retry import retry_with_backoff
from langchain_core.prompts import ChatPromptTemplate

logger = logging.getLogger(__name__)

class Reviewer:
    """
    Reviewer Agent: Reflects, critiques, decides whether to return to planner or complete.
    """
    def __init__(self):
        self.llm = get_llm(temperature=0.1)

    @retry_with_backoff(retries=3)
    def run(self, state: AgentState) -> Dict[str, Any]:
        timeline.add_event("Reviewer", "start")
        logger.info("Reviewer Agent invoked")
        
        if isinstance(state, dict):
            user_request = state.get("user_request", "")
            plan = state.get("plan", "")
            patch = state.get("patch", "")
            test_results = state.get("test_results", {})
            iteration = state.get("iteration", 0)
        else:
            user_request = state.user_request
            plan = state.plan
            patch = state.patch
            test_results = state.test_results
            iteration = getattr(state, "iteration", 0)
        
        try:
            # Infinite Loop Detection
            if iteration > 5:
                logger.error("Max iterations reached. Forcing termination.")
                return {
                    "status": "completed", 
                    "review_notes": "Max iterations reached. Stopping to prevent infinite loop."
                }

            # Analyze results
            passed = test_results.get("passed", False)
            
            if passed:
                # If tests passed, do a code quality review
                prompt = ChatPromptTemplate.from_template(
                    "You are a Senior Code Reviewer.\n"
                    "User Request: {request}\n"
                    "Patch:\n{patch}\n"
                    "Test Results: {results}\n\n"
                    "Review the code for quality, security, and correctness. "
                    "If it looks good, say 'APPROVE'. If not, explain why."
                )
                response = self.llm.invoke(prompt.format(request=user_request, patch=patch, results=test_results))
                review = response.content
                
                if "APPROVE" in review:
                    status = "completed"
                else:
                    status = "planning" # Go back to plan/fix
            else:
                # If tests failed, analyze error
                error_msg = test_results.get("output", "") or test_results.get("error", "")
                
                # Optional: Search for error
                web_help = ""
                if len(error_msg) > 20:
                    try:
                        web_help = search_web(error_msg[:200])
                    except Exception:
                        pass
                
                prompt = ChatPromptTemplate.from_template(
                    "You are a Senior Code Reviewer.\n"
                    "The tests failed.\n"
                    "Error: {error}\n"
                    "Web Search Info: {web}\n\n"
                    "Analyze the failure and provide instructions to fix it."
                )
                response = self.llm.invoke(prompt.format(error=error_msg, web=web_help))
                review = response.content
                status = "planning"

            logger.info(f"Review completed. Decision: {status}")
            return {
                "review_notes": review,
                "status": status,
                "iteration": iteration + 1
            }

        except Exception as e:
            logger.error(f"Reviewer failed: {e}")
            return {
                "review_notes": f"Review failed: {e}",
                "status": "error",
                "message": str(e)
            }

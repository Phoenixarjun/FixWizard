import logging
from src.telemetry.timeline import timeline

import os
from typing import Dict, Any
from src.graph.state import AgentState
from src.utils.model_selector import get_llm
from src.utils.file_ops import write_file
from src.utils.retry import retry_with_backoff
from langchain_core.prompts import ChatPromptTemplate

logger = logging.getLogger(__name__)

class Planner:
    """
    Planner Agent: Long-horizon orchestration and task graph generator.
    """
    def __init__(self):
        self.llm = get_llm(temperature=0.2)

    @retry_with_backoff(retries=3)
    def run(self, state: AgentState) -> Dict[str, Any]:
        timeline.add_event("Planner", "start", {"state": str(state)})
        logger.info("Planner Agent invoked")
        
        # Handle state being a dict or object
        if isinstance(state, dict):
            user_request = state.get("user_request", "")
            plan = state.get("plan", "")
            review_notes = state.get("review_notes", "")
            status = state.get("status", "planning")
        else:
            user_request = state.user_request
            plan = state.plan
            review_notes = state.review_notes
            status = state.status
        
        try:
            # Basic validation
            if not user_request:
                logger.error("Missing user_request in state.")
                return {"status": "error", "message": "Missing user request"}

            # If plan exists and we are just looping back from reviewer (re-planning)
            if plan and status == "planning" and review_notes:
                prompt = ChatPromptTemplate.from_template(
                    "You are a Senior Technical Planner. The previous plan failed or was rejected.\n"
                    "User Request: {request}\n"
                    "Current Plan: {plan}\n"
                    "Reviewer Notes: {notes}\n\n"
                    "Update the plan to address the reviewer's feedback. "
                    "Return ONLY the updated plan in Markdown format."
                )
                response = self.llm.invoke(prompt.format(request=user_request, plan=plan, notes=review_notes))
                new_plan = response.content
                
            elif not plan:
                # Initial Planning
                prompt = ChatPromptTemplate.from_template(
                    "You are a Senior Technical Planner for a software project.\n"
                    "User Request: {request}\n\n"
                    "Create a detailed, step-by-step implementation plan to fulfill this request. "
                    "Break it down into: Analysis, Coding, and Testing steps. "
                    "Return ONLY the plan in Markdown format."
                )
                response = self.llm.invoke(prompt.format(request=user_request))
                new_plan = response.content
            else:
                new_plan = plan

            # Validation: Ensure plan is not empty
            if not new_plan or len(new_plan) < 10:
                logger.warning("Generated plan is too short or empty. Retrying...")
                raise ValueError("Malformed plan generated")

            # Save plan
            write_file(os.path.join("src", "memory", "plan.md"), new_plan)
            
            logger.info("Plan generated successfully.")
            return {
                "plan": new_plan,
                "status": "analyzing",
                "current_step": 1
            }
            
        except Exception as e:
            logger.error(f"Planner failed: {e}")
            return {
                "plan": "Error generating plan. Please check logs.",
                "status": "error",
                "message": str(e)
            }

from typing import Dict, Any
import logging
import os
from crewai import Agent, Task, Crew
from src.utils.model_selector import get_llm
from src.utils.file_ops import write_file

logger = logging.getLogger(__name__)

class DocSummarizer:
    """
    CrewAI Sub-Agent: Summarizes the entire session.
    """
    def generate_report(self, data: Dict[str, Any]) -> str:
        logger.info("DocSummarizer generating report")
        
        # We need to adapt LangChain LLM to CrewAI if possible, or use standard OpenAI
        # CrewAI supports LangChain LLMs.
        llm = get_llm(data.get("llm_model", "gpt-4-turbo"))
        
        agent = Agent(
            role='Documentation Specialist',
            goal='Create a comprehensive summary of the coding session',
            backstory='You are an expert technical writer who documents software changes.',
            verbose=True,
            allow_delegation=False,
            llm=llm
        )
        
        task = Task(
            description=f"Summarize the following session data into a Markdown report:\n\nUser Request: {data.get('user_request')}\nPlan: {data.get('plan')}\nAnalysis: {data.get('analysis')}\nChanges: {data.get('patch')}",
            agent=agent,
            expected_output="A markdown summary of the session."
        )
        
        crew = Crew(
            agents=[agent],
            tasks=[task],
            verbose=True
        )
        
        result = crew.kickoff()
        
        # Save report
        write_file(os.path.join("docs", "summary.md"), str(result))
        
        return str(result)

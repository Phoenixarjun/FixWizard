from typing import Dict, Any
import logging
import os
from crewai import Agent, Task, Crew
from src.utils.model_selector import get_llm
from src.utils.file_ops import write_file

logger = logging.getLogger(__name__)

class CodeQualityReporter:
    """
    CrewAI Sub-Agent: Evaluates code quality heuristics.
    """
    def generate_report(self, data: Dict[str, Any]) -> str:
        logger.info("CodeQualityReporter generating report")
        
        llm = get_llm(data.get("llm_model", "gpt-4-turbo"))
        
        agent = Agent(
            role='Code Quality Auditor',
            goal='Assess code quality and suggest improvements',
            backstory='You are a senior developer who reviews code for best practices.',
            verbose=True,
            allow_delegation=False,
            llm=llm
        )
        
        task = Task(
            description=f"Review this code patch for quality issues:\n\n{data.get('patch')}",
            agent=agent,
            expected_output="A markdown code quality report."
        )
        
        crew = Crew(
            agents=[agent],
            tasks=[task],
            verbose=True
        )
        
        result = crew.kickoff()
        
        write_file(os.path.join("docs", "quality.md"), str(result))
        
        return str(result)

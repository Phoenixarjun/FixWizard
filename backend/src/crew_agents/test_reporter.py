from typing import Dict, Any
import logging
import os
from crewai import Agent, Task, Crew
from src.utils.model_selector import get_llm
from src.utils.file_ops import write_file

logger = logging.getLogger(__name__)

class TestReporter:
    """
    CrewAI Sub-Agent: Converts raw test results into readable natural-language summaries.
    """
    def generate_report(self, data: Dict[str, Any]) -> str:
        logger.info("TestReporter generating report")
        
        llm = get_llm(data.get("llm_model", "gpt-4-turbo"))
        
        agent = Agent(
            role='QA Reporter',
            goal='Generate a readable test report',
            backstory='You are a QA engineer who translates technical test results into clear reports.',
            verbose=True,
            allow_delegation=False,
            llm=llm
        )
        
        task = Task(
            description=f"Analyze these test results and write a report:\n\n{data.get('test_results')}",
            agent=agent,
            expected_output="A markdown test report."
        )
        
        crew = Crew(
            agents=[agent],
            tasks=[task],
            verbose=True
        )
        
        result = crew.kickoff()
        
        write_file(os.path.join("docs", "tests.md"), str(result))
        
        return str(result)

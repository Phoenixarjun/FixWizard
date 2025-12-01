import pytest
from unittest.mock import MagicMock, patch
from src.agents.analyst import Analyst
from src.graph.state import AgentState

@pytest.fixture
def mock_llm():
    with patch('src.agents.analyst.get_llm') as mock:
        mock_instance = MagicMock()
        mock_instance.invoke.return_value.content = "Analysis: The bug is here."
        mock.return_value = mock_instance
        yield mock_instance

@pytest.fixture
def mock_read_file():
    with patch('src.agents.analyst.read_file') as mock:
        mock.return_value = "def foo(): pass"
        yield mock

def test_analyst_run(mock_llm, mock_read_file):
    analyst = Analyst()
    state = AgentState(
        user_request="Fix the bug",
        relevant_files=["src/main.py"],
        plan="Plan: 1. Do this.",
        iterations=0
    )
    
    result = analyst.run(state)
    
    assert result["analysis"] == "Analysis: The bug is here."
    assert result["status"] == "coder"

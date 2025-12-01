import pytest
from unittest.mock import MagicMock, patch
from src.agents.planner import Planner
from src.graph.state import AgentState

@pytest.fixture
def mock_llm():
    with patch('src.agents.planner.get_llm') as mock:
        mock_instance = MagicMock()
        mock_instance.invoke.return_value.content = "Plan: 1. Do this. 2. Do that."
        mock.return_value = mock_instance
        yield mock_instance

def test_planner_initialization(mock_llm):
    planner = Planner()
    assert planner.llm is not None

def test_planner_run(mock_llm):
    planner = Planner()
    state = AgentState(
        user_request="Fix the bug",
        relevant_files=["src/main.py"],
        iterations=0
    )
    
    result = planner.run(state)
    
    assert result["plan"] == "Plan: 1. Do this. 2. Do that."
    assert result["status"] == "analyst"

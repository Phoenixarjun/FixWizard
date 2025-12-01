import pytest
from unittest.mock import MagicMock, patch
from src.agents.reviewer import Reviewer
from src.graph.state import AgentState

@pytest.fixture
def mock_llm():
    with patch('src.agents.reviewer.get_llm') as mock:
        mock_instance = MagicMock()
        mock_instance.invoke.return_value.content = "Confidence: 0.9\nLGTM"
        mock.return_value = mock_instance
        yield mock_instance

def test_reviewer_run(mock_llm):
    reviewer = Reviewer()
    state = AgentState(
        user_request="Fix the bug",
        relevant_files=["src/main.py"],
        patch="diff content",
        test_results="Tests passed",
        iterations=0
    )
    
    result = reviewer.run(state)
    
    assert result["reviewer_confidence"] == 0.9
    assert result["status"] == "end"

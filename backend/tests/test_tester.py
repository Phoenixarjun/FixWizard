import pytest
from unittest.mock import MagicMock, patch
from src.agents.tester import Tester
from src.graph.state import AgentState

@pytest.fixture
def mock_llm():
    with patch('src.agents.tester.get_llm') as mock:
        mock_instance = MagicMock()
        mock_instance.invoke.return_value.content = "Tests passed"
        mock.return_value = mock_instance
        yield mock_instance

@pytest.fixture
def mock_subprocess():
    with patch('subprocess.run') as mock:
        mock.return_value.stdout = "OK"
        mock.return_value.returncode = 0
        yield mock

def test_tester_run(mock_llm, mock_subprocess):
    tester = Tester()
    state = AgentState(
        user_request="Fix the bug",
        relevant_files=["src/main.py"],
        patch="diff content",
        iterations=0
    )
    
    result = tester.run(state)
    
    assert result["test_results"] == "Tests passed"
    assert result["status"] == "reviewer"

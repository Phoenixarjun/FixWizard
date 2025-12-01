import pytest
from unittest.mock import MagicMock, patch
from src.agents.coder import Coder
from src.graph.state import AgentState

@pytest.fixture
def mock_llm():
    with patch('src.agents.coder.get_llm') as mock:
        mock_instance = MagicMock()
        mock_instance.invoke.return_value.content = "```python\ndef foo():\n    print('fixed')\n```"
        mock.return_value = mock_instance
        yield mock_instance

@pytest.fixture
def mock_file_ops():
    with patch('src.agents.coder.read_file') as read_mock, \
         patch('src.agents.coder.write_file') as write_mock:
        read_mock.return_value = "def foo(): pass"
        yield read_mock, write_mock

@pytest.fixture
def mock_faiss():
    with patch('src.agents.coder.FAISSStore') as mock:
        yield mock

def test_coder_run(mock_llm, mock_file_ops, mock_faiss):
    coder = Coder()
    state = AgentState(
        user_request="Fix the bug",
        relevant_files=["src/main.py"],
        plan="Plan",
        analysis="Analysis",
        iterations=0
    )
    
    result = coder.run(state)
    
    assert "patch" in result
    assert result["status"] == "testing"
    assert result["modified_files"] == ["src/main.py"]

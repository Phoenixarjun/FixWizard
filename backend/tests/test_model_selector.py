import pytest
from src.utils.model_selector import get_llm

def test_get_llm():
    llm = get_llm()
    assert llm is not None
    # Check if it has invoke method
    assert hasattr(llm, 'invoke')

from typing import TypedDict, List, Dict, Any, Optional, Annotated
import operator
from dataclasses import dataclass, field

@dataclass
class AgentState:
    """
    The canonical LangGraph state object for FixWizard.
    Using dataclass for better typing support, though TypedDict is often used in LangGraph.
    We will convert to dict when passing to LangGraph if needed, or use TypedDict if preferred.
    LangGraph supports TypedDict natively. Let's stick to TypedDict for compatibility but define structure clearly.
    """
    plan: str = ""
    analysis: str = ""
    patch: str = ""
    test_results: Dict[str, Any] = field(default_factory=dict)
    review_notes: str = ""
    current_step: int = 0
    llm_model: str = "gpt-4-turbo"
    vector_hits: List[str] = field(default_factory=list)
    history: List[Dict[str, Any]] = field(default_factory=list)
    status: str = "planning"
    relevant_files: List[str] = field(default_factory=list)
    modified_files: List[str] = field(default_factory=list)
    user_request: str = ""

    iteration: int = 0

    def to_dict(self) -> Dict[str, Any]:
        return {
            "plan": self.plan,
            "analysis": self.analysis,
            "patch": self.patch,
            "test_results": self.test_results,
            "review_notes": self.review_notes,
            "current_step": self.current_step,
            "llm_model": self.llm_model,
            "vector_hits": self.vector_hits,
            "history": self.history,
            "status": self.status,
            "relevant_files": self.relevant_files,
            "modified_files": self.modified_files,
            "user_request": self.user_request,
            "iteration": self.iteration
        }

# LangGraph expects a TypedDict or similar for the state schema
class GraphState(TypedDict):
    plan: str
    analysis: str
    patch: str
    test_results: Dict[str, Any]
    review_notes: str
    current_step: int
    llm_model: str
    vector_hits: List[str]
    history: Annotated[List[Dict[str, Any]], operator.add]
    status: str
    relevant_files: List[str]
    modified_files: List[str]
    user_request: str
    iteration: int

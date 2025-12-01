from langgraph.graph import StateGraph, END
from src.graph.state import GraphState
from src.agents.planner import Planner
from src.agents.analyst import Analyst
from src.agents.coder import Coder
from src.agents.tester import Tester
from src.agents.reviewer import Reviewer

def create_graph():
    """
    Constructs the FixWizard LangGraph workflow.
    """
    workflow = StateGraph(GraphState)

    # Initialize Agents
    planner = Planner()
    analyst = Analyst()
    coder = Coder()
    tester = Tester()
    reviewer = Reviewer()

    # Add nodes
    workflow.add_node("planner", planner.run)
    workflow.add_node("analyst", analyst.run)
    workflow.add_node("coder", coder.run)
    workflow.add_node("tester", tester.run)
    workflow.add_node("reviewer", reviewer.run)

    # Define edges
    workflow.set_entry_point("planner")

    # Standard flow
    workflow.add_edge("planner", "analyst")
    workflow.add_edge("analyst", "coder")
    workflow.add_edge("coder", "tester")
    workflow.add_edge("tester", "reviewer")

    # Conditional logic for Reviewer
    def reviewer_logic(state: GraphState):
        decision = state.get("status")
        if decision == "completed":
            return END
        elif decision == "planning":
            return "planner"
        elif decision == "analyzing":
            return "analyst"
        elif decision == "coding":
            return "coder"
        else:
            return END

    workflow.add_conditional_edges(
        "reviewer",
        reviewer_logic,
        {
            "planner": "planner",
            "analyst": "analyst",
            "coder": "coder",
            END: END
        }
    )

    return workflow.compile()

import time
from typing import Dict, Any

def calculate_metrics(start_time: float, end_time: float, state: Dict[str, Any], success: bool) -> Dict[str, Any]:
    """
    Calculates benchmark metrics.
    """
    duration = end_time - start_time
    
    # Extract metrics from state if available
    iterations = state.get("iterations", 1) if isinstance(state, dict) else 1
    reviewer_confidence = state.get("reviewer_confidence", 0.0) if isinstance(state, dict) else 0.0
    
    # Mock LLM-based quality score for now (can be enhanced later)
    analysis_quality = 0.8 if success else 0.4
    
    return {
        "duration_seconds": round(duration, 2),
        "iterations": iterations,
        "success": success,
        "reviewer_confidence": reviewer_confidence,
        "analysis_quality_score": analysis_quality,
        "patch_success_rate": 1.0 if success else 0.0,
        "resilience_score": 1.0 if iterations > 1 and success else (0.0 if not success else 1.0) # Bonus for recovering
    }

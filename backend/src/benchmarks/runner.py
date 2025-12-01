import json
import os
import time
import logging
from typing import Dict, Any, List
from src.graph.workflow import create_graph
from src.benchmarks.metrics import calculate_metrics

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

BENCHMARK_DIR = os.path.dirname(os.path.abspath(__file__))
TASKS_DIR = os.path.join(BENCHMARK_DIR, "tasks")
RESULTS_FILE = os.path.join(BENCHMARK_DIR, "benchmark_results.json")

def load_task(task_id: str) -> Dict[str, Any]:
    """Loads a benchmark task by ID."""
    task_path = os.path.join(TASKS_DIR, f"{task_id}.json")
    if not os.path.exists(task_path):
        raise FileNotFoundError(f"Task {task_id} not found at {task_path}")
    
    with open(task_path, "r") as f:
        return json.load(f)

def run_benchmark(task_id: str):
    """Runs a single benchmark task."""
    logger.info(f"Starting benchmark: {task_id}")
    task = load_task(task_id)
    
    # Setup dummy environment (in a real scenario, we'd sandbox this better)
    # For now, we assume the agent works on the actual file system or a temp dir.
    # To avoid messing up the actual project, we should probably use a temp dir 
    # but the current agent implementation might be hardcoded to project paths.
    # Let's assume we pass the file content in the prompt or state for now, 
    # or write the dummy files to a temp location.
    
    # For this implementation, we will simulate the file existence by writing them 
    # to a temporary 'sandbox' directory in the project if possible, 
    # or just rely on the agent's ability to "see" the input provided in the prompt.
    
    # Actually, the agent reads files. So we must write them.
    sandbox_dir = os.path.join(os.getcwd(), "backend", "src", "sandbox")
    os.makedirs(sandbox_dir, exist_ok=True)
    
    # Prepare input files
    for rel_path, content in task["input_files"].items():
        # Re-map path to sandbox
        safe_path = os.path.join(sandbox_dir, os.path.basename(rel_path))
        with open(safe_path, "w") as f:
            f.write(content)
            
    # Initialize Graph
    app = create_graph()
    
    # Run Workflow
    start_time = time.time()
    inputs = {
        "user_request": f"{task['description']} Files are in {sandbox_dir}",
        "relevant_files": [os.path.join(sandbox_dir, os.path.basename(p)) for p in task["input_files"]],
        "iterations": 0
    }
    
    try:
        final_state = app.invoke(inputs)
        success = True # We need to verify against expectations
        
        # Verify expectations
        for file_check in task["expectations"].get("file_exists", []):
            check_path = os.path.join(sandbox_dir, os.path.basename(file_check))
            if not os.path.exists(check_path):
                success = False
                logger.error(f"Expectation failed: File {check_path} does not exist.")
        
        if success:
            for content_check in task["expectations"].get("content_contains", []):
                # Check all files for the content (simplified)
                found = False
                for rel_path in task["input_files"]:
                    check_path = os.path.join(sandbox_dir, os.path.basename(rel_path))
                    if os.path.exists(check_path):
                        with open(check_path, "r") as f:
                            if content_check in f.read():
                                found = True
                                break
                if not found:
                    success = False
                    logger.error(f"Expectation failed: Content '{content_check}' not found.")

    except Exception as e:
        logger.error(f"Benchmark failed with error: {e}")
        success = False
        final_state = {}

    end_time = time.time()
    
    # Calculate Metrics
    metrics = calculate_metrics(start_time, end_time, final_state, success)
    metrics["task_id"] = task_id
    metrics["timestamp"] = time.time()
    
    # Save Results
    save_result(metrics)
    
    logger.info(f"Benchmark {task_id} completed. Success: {success}. Metrics: {metrics}")
    return metrics

def save_result(metrics: Dict[str, Any]):
    """Appends result to the results file."""
    results = []
    if os.path.exists(RESULTS_FILE):
        try:
            with open(RESULTS_FILE, "r") as f:
                results = json.load(f)
        except json.JSONDecodeError:
            pass
            
    results.append(metrics)
    
    with open(RESULTS_FILE, "w") as f:
        json.dump(results, f, indent=2)

if __name__ == "__main__":
    # Example usage
    # run_benchmark("simple_fix")
    pass

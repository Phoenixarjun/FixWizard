import sys
import json
import pytest
import os
from typing import Dict, Any

def run_tests(test_dir: str = ".") -> Dict[str, Any]:
    """
    Runs pytest programmatically and returns structured results.
    """
    # Stub: In real implementation, this would parse pytest output
    # For now, we just run it and capture exit code
    
    exit_code = pytest.main([test_dir, "-v", "--junitxml=results.xml"])
    
    results = {
        "passed": exit_code == 0,
        "exit_code": exit_code,
        "summary": "Tests executed.",
        "details": "See results.xml for details." # Stub
    }
    
    with open("test_results.json", "w") as f:
        json.dump(results, f, indent=2)
        
    return results

if __name__ == "__main__":
    # If arguments provided, use them as test paths
    paths = sys.argv[1:] if len(sys.argv) > 1 else ["."]
    run_tests(paths[0])

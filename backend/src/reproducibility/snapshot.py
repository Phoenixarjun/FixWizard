import shutil
import os
import time
import json
from typing import Dict, Any

SNAPSHOT_DIR = os.path.join(os.getcwd(), "snapshots")

def create_snapshot(state: Dict[str, Any], description: str = "manual"):
    """
    Creates a snapshot of the current workspace state.
    """
    timestamp = int(time.time())
    snapshot_path = os.path.join(SNAPSHOT_DIR, f"{timestamp}_{description}")
    os.makedirs(snapshot_path, exist_ok=True)
    
    # Save State
    with open(os.path.join(snapshot_path, "state.json"), "w") as f:
        json.dump(state, f, indent=2)
        
    # Copy Source Code (backend/src)
    src_path = os.path.join(os.getcwd(), "backend", "src")
    if os.path.exists(src_path):
        shutil.copytree(src_path, os.path.join(snapshot_path, "src"))
        
    # Copy Logs
    logs_path = os.path.join(os.getcwd(), "logs")
    if os.path.exists(logs_path):
        shutil.copytree(logs_path, os.path.join(snapshot_path, "logs"))
        
    print(f"Snapshot created at {snapshot_path}")
    return snapshot_path

if __name__ == "__main__":
    create_snapshot({}, "test_snapshot")

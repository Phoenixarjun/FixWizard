import shutil
import os
import json
import sys

SNAPSHOT_DIR = os.path.join(os.getcwd(), "snapshots")

def restore_snapshot(snapshot_id: str):
    """
    Restores a snapshot by ID (timestamp_description).
    """
    snapshot_path = os.path.join(SNAPSHOT_DIR, snapshot_id)
    if not os.path.exists(snapshot_path):
        print(f"Snapshot {snapshot_id} not found.")
        return False
        
    print(f"Restoring snapshot from {snapshot_path}...")
    
    # Restore Source Code
    src_backup = os.path.join(snapshot_path, "src")
    target_src = os.path.join(os.getcwd(), "backend", "src")
    
    if os.path.exists(src_backup):
        if os.path.exists(target_src):
            shutil.rmtree(target_src)
        shutil.copytree(src_backup, target_src)
        
    # Restore State (just print for now, as state is runtime)
    state_file = os.path.join(snapshot_path, "state.json")
    if os.path.exists(state_file):
        with open(state_file, "r") as f:
            state = json.load(f)
        print("Snapshot state loaded:", state)
        
    print("Restore complete.")
    return True

if __name__ == "__main__":
    if len(sys.argv) > 1:
        restore_snapshot(sys.argv[1])
    else:
        print("Usage: python restore.py <snapshot_id>")

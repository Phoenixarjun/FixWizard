import os
from typing import List, Optional

def read_file(file_path: str) -> str:
    """Reads the content of a file safely."""
    if not os.path.exists(file_path):
        return ""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            return f.read()
    except Exception as e:
        print(f"Error reading file {file_path}: {e}")
        return ""

def write_file(file_path: str, content: str):
    """Writes content to a file safely, creating directories if needed."""
    try:
        os.makedirs(os.path.dirname(file_path), exist_ok=True)
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
    except Exception as e:
        print(f"Error writing file {file_path}: {e}")

def list_files(directory: str, ignore_patterns: List[str] = None) -> List[str]:
    """Lists all files in a directory recursively, respecting ignore patterns."""
    files_list = []
    # Default ignores
    ignore_patterns = ignore_patterns or [
        ".git", "__pycache__", "node_modules", "venv", ".env", 
        ".DS_Store", "dist", "build", "coverage"
    ]
    
    for root, dirs, files in os.walk(directory):
        # Filter directories in-place
        dirs[:] = [d for d in dirs if d not in ignore_patterns]
        
        for file in files:
            if file not in ignore_patterns and not any(file.endswith(ext) for ext in ['.pyc', '.pyo']):
                # Check if file path contains any ignored directory (double check)
                rel_path = os.path.relpath(os.path.join(root, file), directory)
                if not any(part in ignore_patterns for part in rel_path.split(os.sep)):
                     files_list.append(os.path.join(root, file))
    return files_list

def get_project_files(root_dir: str) -> List[str]:
    """Helper to get all relevant project files for context."""
    return list_files(root_dir)

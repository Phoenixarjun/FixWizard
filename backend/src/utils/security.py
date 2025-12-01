import os
import re
import logging
from typing import Optional

logger = logging.getLogger(__name__)

# Define the workspace root securely
# In a real production app, this should be strictly enforced to a specific directory
WORKSPACE_ROOT = os.path.abspath(os.getcwd())

def is_safe_path(path: str, base_dir: Optional[str] = None) -> bool:
    """
    Verifies that the path is within the base_dir (default: WORKSPACE_ROOT).
    Prevents directory traversal attacks.
    """
    if base_dir is None:
        base_dir = WORKSPACE_ROOT
        
    # Resolve absolute paths
    abs_base = os.path.abspath(base_dir)
    abs_path = os.path.abspath(os.path.join(abs_base, path))
    
    return os.path.commonprefix([abs_path, abs_base]) == abs_base

def sanitize_command(command: str) -> str:
    """
    Sanitizes a shell command to prevent injection.
    This is a basic heuristic and should be used with caution.
    """
    # Block dangerous characters and commands
    dangerous_patterns = [
        r";", r"&&", r"\|\|", r"`", r"\$\(",  # Chaining/Subshells
        r"rm\s+-rf", r"mkfs", r"dd", r":\(\)\{ :\|:& \};:" # Destructive commands
    ]
    
    for pattern in dangerous_patterns:
        if re.search(pattern, command):
            logger.warning(f"Blocked dangerous command pattern: {pattern} in '{command}'")
            raise ValueError(f"Command contains unsafe patterns: {pattern}")
            
    return command

def validate_file_access(file_path: str, mode: str = "r") -> None:
    """
    Validates if a file can be accessed in the given mode safely.
    Raises PermissionError or ValueError if unsafe.
    """
    if not is_safe_path(file_path):
        raise PermissionError(f"Access denied: Path '{file_path}' is outside workspace.")
        
    # Prevent editing critical backend files if running in the same dir
    # This is a heuristic to protect the agent's own brain
    abs_path = os.path.abspath(file_path)
    backend_src = os.path.abspath(os.path.join(WORKSPACE_ROOT, "src"))
    
    if "w" in mode or "a" in mode:
        if os.path.commonprefix([abs_path, backend_src]) == backend_src:
             # Allow editing if explicit user permission (omitted for now)
             # For now, we warn but maybe allow if it's the task?
             # Let's strictly block editing 'src/agents' etc to prevent lobotomy
             if "src\\agents" in abs_path or "src/agents" in abs_path:
                 raise PermissionError("Safety Violation: Agent cannot modify its own source code.")

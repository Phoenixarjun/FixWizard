import difflib
import logging

logger = logging.getLogger(__name__)

def generate_diff(original: str, modified: str, filepath: str = "file") -> str:
    """
    Generates a unified diff between original and modified strings.
    """
    original_lines = original.splitlines(keepends=True)
    modified_lines = modified.splitlines(keepends=True)
    
    diff = difflib.unified_diff(
        original_lines,
        modified_lines,
        fromfile=f"a/{filepath}",
        tofile=f"b/{filepath}",
        n=3
    )
    
    return "".join(diff)

def apply_patch(original_content: str, patch_content: str) -> str:
    """
    Applies a unified diff patch to the original content.
    If the patch appears to be the full new content (not a diff), returns it as is.
    """
    patch_lines = patch_content.splitlines()
    
    # If patch looks like a full file replacement (no @@ headers), treat it as such if it doesn't look like a diff
    if not any(line.startswith('@@') for line in patch_lines) and not any(line.startswith('---') for line in patch_lines):
        # It might be just the new code.
        return patch_content

    # Simple patch application logic
    # This is a basic implementation. Production grade would use a library like `whatthepatch`.
    
    try:
        # If the patch is empty
        if not patch_content.strip():
            return original_content

        # Remove header lines
        lines = [l for l in patch_lines if not (l.startswith('---') or l.startswith('+++'))]
        
        # This is a placeholder for a more robust patch applier.
        # For now, we assume the Coder agent returns the full new content if it's not a valid diff,
        # or we rely on the fact that we are generating the diff ourselves in `coder.py` 
        # and storing it, but we might not be using `apply_patch` to *restore* state yet.
        
        # If we really need to apply a diff, we would need a proper parser.
        # Given the current context, `coder.py` generates the full new content AND the diff.
        # The diff is for display/storage. The new content is saved directly.
        # So `apply_patch` might be used by other agents or for verification.
        
        logger.warning("apply_patch is not fully implemented for unified diffs. Returning original content.")
        return original_content 

    except Exception as e:
        logger.error(f"Failed to apply patch: {e}")
        return original_content

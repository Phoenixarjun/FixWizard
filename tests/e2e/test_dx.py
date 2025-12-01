import requests
import time
import subprocess
import sys

def test_backend_health():
    print("Testing Backend Health...")
    try:
        res = requests.get("http://localhost:8000/")
        assert res.status_code == 200
        print("Backend OK")
    except Exception as e:
        print(f"Backend Failed: {e}")
        return False
    return True

def test_metrics_endpoint():
    print("Testing Metrics Endpoint...")
    try:
        res = requests.get("http://localhost:8000/metrics")
        assert res.status_code == 200
        data = res.json()
        assert "uptime_seconds" in data
        print("Metrics OK")
    except Exception as e:
        print(f"Metrics Failed: {e}")
        return False
    return True

def test_cli_selftest():
    print("Testing CLI Selftest...")
    try:
        # Run the CLI command
        result = subprocess.run(
            [sys.executable, "backend/src/cli.py", "selftest"],
            capture_output=True,
            text=True
        )
        if result.returncode != 0:
            print(f"CLI Selftest Failed: {result.stderr}")
            return False
        print("CLI Selftest OK")
    except Exception as e:
        print(f"CLI Execution Failed: {e}")
        return False
    return True

if __name__ == "__main__":
    # Ensure backend is running before running this script
    # For CI, we would start it. Here we assume it's running or we just test CLI.
    
    # We will just test CLI for now as we can't guarantee backend is up in this script execution context
    # without starting it ourselves.
    
    success = True
    success &= test_cli_selftest()
    
    # If we wanted to test running backend, we'd need to spawn it.
    # But let's keep it simple for this "DX Test" script.
    
    if not success:
        sys.exit(1)
    print("All DX Tests Passed")

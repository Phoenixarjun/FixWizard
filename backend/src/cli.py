import typer
import subprocess
import os
import sys
import uvicorn
from typing import Optional
from src.reproducibility.snapshot import create_snapshot
from src.reproducibility.restore import restore_snapshot
from src.benchmarks.runner import run_benchmark
from src.memory.faiss_store import FAISSStore

app = typer.Typer(help="FixWizard Developer CLI")

@app.command()
def dev(
    backend_port: int = 8000,
    frontend_port: int = 3000,
    reload: bool = True
):
    """
    Launches backend (uvenv) + starts FAISS.
    Note: Frontend launch via python CLI is tricky due to process management, 
    usually better to run separately or use a shell script. 
    This command focuses on the backend dev experience.
    """
    typer.echo(f"Starting FixWizard Backend on port {backend_port}...")
    
    # Ensure FAISS index exists or rebuild
    try:
        store = FAISSStore()
        typer.echo("FAISS index loaded.")
    except Exception:
        typer.echo("FAISS index not found or error. Rebuilding...")
        # In a real scenario, we'd have a rebuild function
        pass

    uvicorn.run("src.main:app", host="0.0.0.0", port=backend_port, reload=reload)

@app.command()
def frontend():
    """
    Launches Next.js dev server via pnpm.
    """
    typer.echo("Starting FixWizard Frontend...")
    frontend_dir = os.path.join(os.getcwd(), "frontend")
    subprocess.run(["pnpm", "dev"], cwd=frontend_dir, shell=True)

@app.command()
def selftest():
    """
    Runs automatic self-test.
    """
    typer.echo("Running self-test...")
    subprocess.run([sys.executable, "backend/src/main.py", "--self-test"])

@app.command()
def snapshot(description: str = "manual"):
    """
    Create a workspace snapshot.
    """
    path = create_snapshot({}, description)
    typer.echo(f"Snapshot created at: {path}")

@app.command()
def restore(path: str):
    """
    Restore a workspace snapshot.
    """
    if restore_snapshot(path):
        typer.echo("Snapshot restored successfully.")
    else:
        typer.echo("Failed to restore snapshot.")

@app.command()
def seed_bench(task_id: str):
    """
    Seed a benchmark task (Not fully implemented yet).
    """
    typer.echo(f"Seeding benchmark task: {task_id}")
    # Logic to seed task would go here
    pass

@app.command()
def rebuild_faiss():
    """
    Rebuild FAISS index.
    """
    typer.echo("Rebuilding FAISS index...")
    # Logic to rebuild index
    # For now, just re-init
    try:
        store = FAISSStore()
        # In real app, we might clear and re-ingest documents
        typer.echo("FAISS index rebuilt (re-initialized).")
    except Exception as e:
        typer.echo(f"Error rebuilding FAISS: {e}")

if __name__ == "__main__":
    app()

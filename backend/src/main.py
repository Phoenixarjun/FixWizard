from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.api.routes import router
from src.config import settings
from src.telemetry.profiler import profiler
import uvicorn

app = FastAPI(
    title=settings.APP_NAME,
    description="Backend API for FixWizard Deep Agent System",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api/v1")

@app.get("/")
async def root():
    return {"message": "Welcome to FixWizard API"}

@app.get("/metrics")
async def get_metrics():
    return profiler.snapshot()

if __name__ == "__main__":
    import argparse
    import sys
    from src.benchmarks.runner import run_benchmark
    
    parser = argparse.ArgumentParser(description="FixWizard Backend")
    parser.add_argument("--self-test", action="store_true", help="Run automatic self-test")
    args, unknown = parser.parse_known_args()
    
    if args.self_test:
        print("Running self-test...")
        # Run a simple benchmark as self-test
        try:
            metrics = run_benchmark("simple_fix")
            print(f"Self-test completed. Success: {metrics['success']}")
            sys.exit(0 if metrics['success'] else 1)
        except Exception as e:
            print(f"Self-test failed: {e}")
            sys.exit(1)
            
    uvicorn.run("src.main:app", host="0.0.0.0", port=8000, reload=True)

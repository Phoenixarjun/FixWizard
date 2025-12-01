#!/bin/bash

# FixWizard Developer Startup Script

echo "Starting FixWizard Development Environment..."

# Function to kill all background processes on exit
cleanup() {
    echo "Shutting down..."
    kill $(jobs -p) 2>/dev/null
}
trap cleanup EXIT

# Start Ollama if available (optional)
if command -v ollama &> /dev/null; then
    echo "Starting Ollama..."
    ollama serve &
else
    echo "Ollama not found, skipping..."
fi

# Start Backend
echo "Starting Backend (FastAPI)..."
cd backend
python src/cli.py dev &
BACKEND_PID=$!
cd ..

# Start Frontend
echo "Starting Frontend (Next.js)..."
cd frontend
pnpm dev &
FRONTEND_PID=$!
cd ..

echo "FixWizard is running!"
echo "Backend: http://localhost:8000"
echo "Frontend: http://localhost:3000"
echo "Press Ctrl+C to stop."

wait $BACKEND_PID $FRONTEND_PID

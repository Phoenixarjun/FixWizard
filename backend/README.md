# FixWizard Backend

The backend engine for FixWizard, built with Python, LangGraph, and FastAPI.

## Architecture

- **LangGraph**: Orchestrates the state machine between agents.
- **Agents**:
  - **Planner**: Decomposes tasks.
  - **Analyst**: Gathers context.
  - **Coder**: Generates code.
  - **Tester**: Validates changes.
  - **Reviewer**: Assures quality.
- **Memory**: FAISS-based vector search for codebase context.
- **Sandbox**: Isolated Docker environment for running tests.

## Setup

1. **Install uv** (optional but recommended): `pip install uv`
2. **Install Dependencies**:
   ```bash
   uv sync
   # OR
   pip install -r requirements.txt
   ```
3. **Environment Variables**:
   Create a `.env` file in `backend/` with:
   ```
   OPENAI_API_KEY=sk-...
   GOOGLE_API_KEY=...
   ```

## Running

```bash
python src/main.py
```
The API will be available at `http://localhost:8000`.
Docs at `http://localhost:8000/docs`.

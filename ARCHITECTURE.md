# FixWizard Architecture

## Overview
FixWizard uses a multi-agent architecture orchestrated by LangGraph.

## Agents

1. **Planner**: Analyzes the user request and creates a step-by-step plan.
2. **Analyst**: Reads relevant files and identifies the root cause or implementation details.
3. **Coder**: Generates code patches using an LLM.
4. **Tester**: Runs tests in a sandbox environment to verify changes.
5. **Reviewer**: Reviews the code and test results, deciding whether to approve or request changes.

## Data Flow
`User Request` -> `Planner` -> `Analyst` -> `Coder` -> `Tester` -> `Reviewer` -> `Final Output`

## Key Components

- **State Management**: `AgentState` (TypedDict) passes data between agents.
- **Memory**: FAISS vector store for retrieving relevant code snippets and past solutions.
- **Model Selector**: dynamically chooses between OpenAI, Google, or local Ollama models based on availability and configuration.
- **Telemetry**: Tracks performance metrics and agent execution timeline.

## Tech Stack
- **Backend**: Python, FastAPI, LangChain, LangGraph, FAISS
- **Frontend**: TypeScript, Next.js, Tailwind CSS, shadcn/ui
- **DevOps**: Docker, GitHub Actions

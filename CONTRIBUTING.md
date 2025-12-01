# Contributing to FixWizard

We welcome contributions! Please follow these guidelines to ensure a smooth process.

## Development Workflow

1. **Fork and Clone**: Fork the repo and clone it locally.
2. **Branching**: Create a new branch for your feature or fix (`git checkout -b feature/my-feature`).
3. **Coding Standards**:
   - Python: Follow PEP 8. We use `black` and `isort`.
   - TypeScript: Follow standard React practices. We use `prettier` and `eslint`.
4. **Testing**:
   - Run unit tests: `pytest backend/tests/`
   - Run self-test: `python backend/src/cli.py selftest`
5. **Commit Messages**: Use clear, descriptive commit messages.
6. **Pull Request**: Submit a PR to the `main` branch.

## Project Structure

- `backend/`: FastAPI backend and AI agents.
- `frontend/`: Next.js frontend and UI components.
- `.devcontainer/`: Docker dev environment.
- `.vscode/`: Editor settings.

## Adding a New Agent

1. Create a new file in `backend/src/agents/`.
2. Inherit from a base class or implement the `run` method.
3. Register the agent in `backend/src/graph/workflow.py`.
4. Add unit tests in `backend/tests/`.

## Reporting Issues

Please use the GitHub Issues tracker to report bugs or request features. Provide as much detail as possible.

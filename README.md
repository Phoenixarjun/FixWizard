# FixWizard

FixWizard is an advanced AI agent system designed to autonomously fix code bugs, refactor code, and run tests. It leverages a multi-agent architecture (Planner, Analyst, Coder, Tester, Reviewer) to ensure high-quality code modifications.

## 🚀 Quickstart

### Prerequisites
- Python 3.11+
- Node.js 18+ & pnpm
- Docker (optional, for dev container)
- Ollama (optional, for local models)

### Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/fixwizard.git
   cd fixwizard
   ```

2. **Environment Variables:**
   Copy `.env.example` to `.env` and fill in your API keys.
   ```bash
   cp .env.example .env
   ```

3. **Run Development Environment:**
   Use the provided script to launch backend, frontend, and Ollama (if installed).
   ```bash
   ./dev.sh
   ```
   - Backend: http://localhost:8000
   - Frontend: http://localhost:3000
   - Developer Console: http://localhost:3000/dev

### Using the CLI

FixWizard comes with a developer CLI for common tasks.

```bash
# Run self-test
python backend/src/cli.py selftest

# Create a snapshot
python backend/src/cli.py snapshot --description "before-refactor"

# Restore a snapshot
python backend/src/cli.py restore snapshots/1234567890_before-refactor
```

## 🛠️ Developer Experience

### VSCode
Open the project in VSCode. We provide recommended extensions and settings for a smooth experience.
- **Debug**: Use the "Backend: FastAPI" and "Frontend: Next.js" launch configurations.
- **Dev Container**: Reopen in Container for a pre-configured environment.

### Benchmarks
Run internal benchmarks to validate system performance.
```bash
python backend/src/benchmarks/runner.py
```

## 📚 Documentation
- [Architecture](ARCHITECTURE.md)
- [Contributing](CONTRIBUTING.md)
- [Examples](EXAMPLES.md)

## 🐛 Troubleshooting
- **Ollama not running**: Ensure Ollama is installed and running (`ollama serve`).
- **FAISS errors**: Run `python backend/src/cli.py rebuild-faiss` to reset the memory index.
- **Docker permissions**: Ensure your user is in the `docker` group.

## License
MIT

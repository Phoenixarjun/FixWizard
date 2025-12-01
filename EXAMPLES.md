# FixWizard Examples

Here are some example tasks you can run with FixWizard.

## 1. Simple Bug Fix
**Scenario**: A Python function has a syntax error (indentation).
**Input**: `backend/src/benchmarks/tasks/simple_fix.json`
**Command**:
```bash
python backend/src/benchmarks/runner.py --task simple_fix
```

## 2. Medium Bug (Logic Error)
**Scenario**: A calculator function crashes on division by zero.
**Input**: `backend/src/benchmarks/tasks/medium_bug.json`
**Command**:
```bash
python backend/src/benchmarks/runner.py --task medium_bug
```

## 3. Complex Refactor
**Scenario**: Refactor a monolithic function into a class with methods.
**Input**: `backend/src/benchmarks/tasks/complex_refactor.json`
**Command**:
```bash
python backend/src/benchmarks/runner.py --task complex_refactor
```

## Running via UI
1. Go to http://localhost:3000/dev
2. Use the **Agent Playground** to manually trigger the `Planner` with a request like:
   > "Fix the indentation error in src/utils/diff_utils.py"

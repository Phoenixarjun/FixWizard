# Tutorial: Run Your First Fix

In this tutorial, you will learn how to use FixWizard to fix a simple bug.

## Prerequisites
- FixWizard installed and running (`./dev.sh`)

## Steps

1. **Seed the Bug**
   We will create a file with a bug.
   ```bash
   echo "def hello():\nprint('Hello')" > backend/src/sandbox/buggy.py
   ```

2. **Open Developer Console**
   Navigate to http://localhost:3000/dev

3. **Trigger Planner**
   In the **Agent Playground**, select **Planner** and enter:
   > "Fix the indentation error in backend/src/sandbox/buggy.py"

4. **Observe Execution**
   Watch the **Live Logs Panel** and **Plan Explorer** as the agents work.

5. **Verify Result**
   Check the **Diff Editor** to see the proposed changes.

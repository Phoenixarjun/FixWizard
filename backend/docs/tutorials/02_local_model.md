# Tutorial: Add a Local Ollama Model

Learn how to use a local LLM with FixWizard.

## Prerequisites
- Ollama installed

## Steps

1. **Pull a Model**
   ```bash
   ollama pull llama3
   ```

2. **Configure FixWizard**
   In `.env`, set:
   ```env
   DEFAULT_MODEL=ollama/llama3
   ```

3. **Verify**
   Go to http://localhost:3000/dev and check the **Model Selector**. It should show "Local" provider.

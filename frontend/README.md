# FixWizard Frontend

The web interface for FixWizard, built with Next.js and Tailwind CSS.

## Features

- **Task Input**: Submit coding tasks and select models.
- **Plan Viewer**: Real-time view of the agent's implementation plan.
- **Diff Viewer**: See code changes as they are generated.
- **Test Results**: View validation outcomes.

## Setup

1. **Install Dependencies**:
   ```bash
   pnpm install
   ```

2. **Run Development Server**:
   ```bash
   pnpm dev
   ```
   Open `http://localhost:3000`.

## Configuration

Update `app/api/fixwizard.ts` if your backend runs on a different port/host.

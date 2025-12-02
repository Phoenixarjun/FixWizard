const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1"

export interface ApiResponse<T> {
  data: T | null
  error: string | null
  isOffline: boolean
}

async function fetchWithFallback<T>(endpoint: string, fallbackData: T, options?: RequestInit): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const data = await response.json()
    return { data, error: null, isOffline: false }
  } catch (error) {
    console.warn(`API call to ${endpoint} failed, using fallback data. Error:`, error)
    return { data: fallbackData, error: error instanceof Error ? error.message : "Unknown error", isOffline: true }
  }
}

// Mock data (kept for fallback/offline mode)
export const mockState = {
  status: "idle",
  currentAgent: null,
  progress: 0,
  lastRun: new Date().toISOString(),
  telemetry: {
    cpu: 45,
    memory: 62,
    activeAgents: 0,
  },
}

export const mockPlan = {
  steps: [
    { id: 1, title: "Analyze codebase structure", status: "completed", agent: "analyst" },
    { id: 2, title: "Generate implementation plan", status: "completed", agent: "planner" },
    { id: 3, title: "Implement code changes", status: "in-progress", agent: "coder" },
    { id: 4, title: "Run test suite", status: "pending", agent: "tester" },
    { id: 5, title: "Review and validate", status: "pending", agent: "reviewer" },
  ],
}

export const mockDiff = {
  files: [
    {
      filename: "src/components/Button.tsx",
      additions: 15,
      deletions: 3,
      hunks: [
        {
          oldStart: 10,
          newStart: 10,
          changes: [
            { type: "context", content: "import React from 'react';" },
            { type: "deletion", content: "export const Button = (props) => {" },
            { type: "addition", content: "export const Button: React.FC<ButtonProps> = (props) => {" },
            { type: "context", content: "  const { children, variant = 'primary' } = props;" },
          ],
        },
      ],
    },
  ],
}

export const mockTests = {
  total: 42,
  passed: 38,
  failed: 2,
  skipped: 2,
  duration: "12.5s",
  results: [
    { name: "Button renders correctly", status: "passed", duration: "0.12s" },
    { name: "Button handles click events", status: "passed", duration: "0.08s" },
    { name: "Button displays loading state", status: "failed", duration: "0.15s", error: "Expected loading spinner" },
    { name: "Button accessibility check", status: "passed", duration: "0.05s" },
  ],
}

export const mockLogs = [
  { timestamp: "2024-12-02T10:30:00Z", level: "info", agent: "planner", message: "Starting analysis phase" },
  { timestamp: "2024-12-02T10:30:05Z", level: "info", agent: "analyst", message: "Scanning project structure" },
  { timestamp: "2024-12-02T10:30:10Z", level: "debug", agent: "analyst", message: "Found 156 source files" },
  { timestamp: "2024-12-02T10:30:15Z", level: "info", agent: "planner", message: "Generating implementation plan" },
  { timestamp: "2024-12-02T10:30:20Z", level: "warn", agent: "coder", message: "Complex dependency detected" },
]

export const mockBenchmarks = [
  { id: 1, task: "Code Generation", score: 94.5, duration: "2.3s", status: "passed" },
  { id: 2, task: "Bug Detection", score: 87.2, duration: "1.8s", status: "passed" },
  { id: 3, task: "Test Generation", score: 91.0, duration: "3.1s", status: "passed" },
  { id: 4, task: "Documentation", score: 88.7, duration: "1.5s", status: "passed" },
]

export const mockSnapshots = [
  { id: "snap-001", timestamp: "2024-12-02T09:00:00Z", description: "Pre-refactor backup", size: "2.4 MB" },
  { id: "snap-002", timestamp: "2024-12-02T10:00:00Z", description: "After component update", size: "2.5 MB" },
  { id: "snap-003", timestamp: "2024-12-02T11:00:00Z", description: "Current state", size: "2.6 MB" },
]

export const mockDocs = [
  { id: "getting-started", title: "Getting Started", path: "/docs/getting-started" },
  { id: "configuration", title: "Configuration", path: "/docs/configuration" },
  { id: "agents", title: "Agent System", path: "/docs/agents" },
  { id: "api-reference", title: "API Reference", path: "/docs/api-reference" },
  { id: "troubleshooting", title: "Troubleshooting", path: "/docs/troubleshooting" },
]

export const mockDocContent = `
# Getting Started with FixWizard

FixWizard is an autonomous deep coding system that leverages multi-agent reasoning to analyze, plan, implement, test, and review code changes.

## Quick Start

1. **Configure your project** - Set up the FixWizard configuration file
2. **Describe your task** - Use natural language to describe what you want to achieve
3. **Start FixWizard** - Let the agents work their magic
4. **Review changes** - Examine the proposed changes and approve them

## Key Features

### Multi-Agent Architecture
FixWizard uses specialized agents for different tasks:
- **Planner** - Creates implementation strategies
- **Analyst** - Analyzes codebase structure
- **Coder** - Implements code changes
- **Tester** - Generates and runs tests
- **Reviewer** - Validates changes

### Intelligent Planning
The system breaks down complex tasks into manageable steps and orchestrates agent collaboration.

### Automated Testing
Comprehensive test generation and execution to ensure code quality.
`

// API functions
export const api = {
  getState: (threadId?: string) => fetchWithFallback(threadId ? `/fixwizard/state?thread_id=${threadId}` : "/fixwizard/state", mockState),
  startFixWizard: (user_request: string, model_name: string = "gpt-4-turbo") =>
    fetchWithFallback("/fixwizard/start", { success: true }, { method: "POST", body: JSON.stringify({ user_request, model_name }) }),
  runFixWizard: (threadId: string) => fetchWithFallback(`/fixwizard/run?thread_id=${threadId}`, { success: true }, { method: "POST" }),
  selectModel: (model: string) =>
    fetchWithFallback(
      "/fixwizard/select-model",
      { success: true },
      { method: "POST", body: JSON.stringify({ model }) },
    ),
  getDocs: (threadId?: string) => fetchWithFallback(threadId ? `/fixwizard/docs?thread_id=${threadId}` : "/fixwizard/docs", mockDocs),
  getDocContent: (id: string) => fetchWithFallback(`/fixwizard/docs/${id}`, mockDocContent),
  getLogs: (agent?: string) => fetchWithFallback(`/logs${agent ? `?agent=${agent}` : ""}`, mockLogs),
  getBenchmarks: () => fetchWithFallback("/benchmarks", mockBenchmarks),
  runBenchmark: (task: string) =>
    fetchWithFallback("/benchmarks/run", { success: true }, { method: "POST", body: JSON.stringify({ task }) }),
  getSnapshots: () => fetchWithFallback("/snapshots", mockSnapshots),
  createSnapshot: (description: string) =>
    fetchWithFallback("/snapshots", { success: true }, { method: "POST", body: JSON.stringify({ description }) }),
  restoreSnapshot: (id: string) => fetchWithFallback(`/snapshots/${id}/restore`, { success: true }, { method: "POST" }),
  runAgent: (agent: string, input: string) =>
    fetchWithFallback(
      `/agents/${agent}/run`,
      { output: { result: "Agent executed successfully", input, agent } },
      { method: "POST", body: JSON.stringify({ input }) },
    ),
}

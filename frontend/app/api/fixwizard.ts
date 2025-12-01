const API_BASE = "http://localhost:8000/api/v1";

export interface TaskResponse {
  thread_id: string;
  status: string;
  message: string;
}

export interface StateResponse {
  thread_id: string;
  status: string;
  plan: string;
  current_step: number;
  history: any[];
}

export const fixwizardApi = {
  startTask: async (userRequest: string, modelName: string = "gpt-4-turbo"): Promise<TaskResponse> => {
    const res = await fetch(`${API_BASE}/fixwizard/start`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_request: userRequest, model_name: modelName }),
    });
    return res.json();
  },

  runTask: async (threadId: string): Promise<TaskResponse> => {
    const res = await fetch(`${API_BASE}/fixwizard/run?thread_id=${threadId}`, {
      method: "POST",
    });
    return res.json();
  },

  getState: async (threadId: string): Promise<StateResponse> => {
    const res = await fetch(`${API_BASE}/fixwizard/state?thread_id=${threadId}`);
    return res.json();
  },
  
  getModels: async (): Promise<{ models: string[] }> => {
    const res = await fetch(`${API_BASE}/fixwizard/models`);
    return res.json();
  }
};

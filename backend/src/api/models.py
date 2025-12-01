from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class TaskRequest(BaseModel):
    user_request: str
    model_name: Optional[str] = "gpt-4-turbo"

class TaskResponse(BaseModel):
    thread_id: str
    status: str
    message: str

class StateResponse(BaseModel):
    thread_id: str
    status: str
    plan: Optional[str]
    current_step: int
    history: List[Dict[str, Any]]

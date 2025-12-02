from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class StartTaskRequest(BaseModel):
    user_request: str
    model_name: Optional[str] = "gpt-4-turbo"

class TaskResponse(BaseModel):
    thread_id: str
    status: str
    message: str

class StateResponse(BaseModel):
    thread_id: str
    status: str
    plan: str
    current_step: int
    history: List[Dict[str, Any]]

class LogEntry(BaseModel):
    timestamp: str
    level: str
    agent: str
    message: str

class BenchmarkResult(BaseModel):
    id: int
    task: str
    score: float
    duration: str
    status: str

class Snapshot(BaseModel):
    id: str
    timestamp: str
    description: str
    size: str

class CreateSnapshotRequest(BaseModel):
    description: str

class RunBenchmarkRequest(BaseModel):
    task: str

class SelectModelRequest(BaseModel):
    model: str

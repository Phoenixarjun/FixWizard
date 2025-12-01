import time
from typing import List, Dict, Any
import json
import os

class Timeline:
    def __init__(self):
        self.events: List[Dict[str, Any]] = []
        
    def add_event(self, agent: str, event_type: str, details: Dict[str, Any] = None):
        event = {
            "timestamp": time.time(),
            "agent": agent,
            "type": event_type,
            "details": details or {}
        }
        self.events.append(event)
        
    def get_events(self) -> List[Dict[str, Any]]:
        return self.events
        
    def save(self, filepath: str):
        with open(filepath, "w") as f:
            json.dump(self.events, f, indent=2)

timeline = Timeline()

import time
import psutil
import os
from typing import Dict, Any

class Profiler:
    def __init__(self):
        self.process = psutil.Process(os.getpid())
        self.start_time = time.time()
        self.start_cpu = self.process.cpu_times()
        self.start_memory = self.process.memory_info().rss

    def snapshot(self) -> Dict[str, Any]:
        current_time = time.time()
        current_cpu = self.process.cpu_times()
        current_memory = self.process.memory_info().rss
        
        cpu_usage = (current_cpu.user - self.start_cpu.user) + (current_cpu.system - self.start_cpu.system)
        memory_usage_mb = current_memory / (1024 * 1024)
        
        return {
            "timestamp": current_time,
            "cpu_seconds": round(cpu_usage, 4),
            "memory_mb": round(memory_usage_mb, 2),
            "uptime_seconds": round(current_time - self.start_time, 2)
        }

profiler = Profiler()

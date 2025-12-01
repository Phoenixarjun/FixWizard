"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TelemetryData {
  cpu_usage: number;
  memory_mb: number;
  active_agents: number;
}

export function TelemetryPanel() {
  const [data, setData] = useState<TelemetryData>({ cpu_usage: 0, memory_mb: 0, active_agents: 0 });

  useEffect(() => {
    // Mock telemetry update
    const interval = setInterval(() => {
      setData({
        cpu_usage: Math.random() * 100,
        memory_mb: 200 + Math.random() * 50,
        active_agents: Math.floor(Math.random() * 3)
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>System Telemetry</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold">{data.cpu_usage.toFixed(1)}%</div>
            <div className="text-xs text-gray-500">CPU Usage</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{data.memory_mb.toFixed(0)} MB</div>
            <div className="text-xs text-gray-500">Memory</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{data.active_agents}</div>
            <div className="text-xs text-gray-500">Active Agents</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

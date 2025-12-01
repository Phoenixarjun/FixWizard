"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

interface LogEntry {
  timestamp: string;
  level: string;
  message: string;
  agent?: string;
}

export function LiveLogsPanel() {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  useEffect(() => {
    // Mock log stream
    const interval = setInterval(() => {
      const newLog: LogEntry = {
        timestamp: new Date().toLocaleTimeString(),
        level: Math.random() > 0.9 ? "ERROR" : "INFO",
        message: `System event occurred: ${Math.random().toString(36).substring(7)}`,
        agent: ["Planner", "Coder", "System"][Math.floor(Math.random() * 3)]
      };
      setLogs(prev => [newLog, ...prev].slice(0, 50));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="h-[400px] flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Live Logs</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-full p-4">
          <div className="space-y-2">
            {logs.map((log, idx) => (
              <div key={idx} className="text-xs font-mono flex gap-2 border-b border-gray-100 pb-1 last:border-0">
                <span className="text-gray-400 shrink-0">{log.timestamp}</span>
                <Badge variant="outline" className={`h-5 px-1 ${log.level === "ERROR" ? "text-red-500 border-red-200" : "text-blue-500 border-blue-200"}`}>
                  {log.level}
                </Badge>
                {log.agent && <span className="font-semibold text-gray-600">[{log.agent}]</span>}
                <span className="break-all">{log.message}</span>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

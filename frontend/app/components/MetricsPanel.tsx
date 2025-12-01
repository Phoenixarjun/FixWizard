"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Metrics {
  timestamp: number;
  cpu_seconds: number;
  memory_mb: number;
  uptime_seconds: number;
}

export function MetricsPanel() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await fetch('http://localhost:8000/metrics');
        if (res.ok) {
          const data = await res.json();
          setMetrics(data);
        }
      } catch (error) {
        console.error("Failed to fetch metrics", error);
      }
    };

    fetchMetrics();
    const interval = setInterval(fetchMetrics, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!metrics) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Backend Metrics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-gray-500">Uptime</div>
            <div className="font-mono">{metrics.uptime_seconds.toFixed(0)}s</div>
          </div>
          <div>
            <div className="text-gray-500">Memory</div>
            <div className="font-mono">{metrics.memory_mb.toFixed(1)} MB</div>
          </div>
          <div>
            <div className="text-gray-500">CPU Time</div>
            <div className="font-mono">{metrics.cpu_seconds.toFixed(2)}s</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

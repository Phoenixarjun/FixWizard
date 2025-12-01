"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface BenchmarkResult {
  task_id: string;
  success: boolean;
  duration_seconds: number;
  iterations: number;
  timestamp: number;
}

export function BenchmarkViewer() {
  const [results, setResults] = useState<BenchmarkResult[]>([]);

  useEffect(() => {
    // In a real app, fetch from backend API
    // For now, mock data or try to read from a static file served by backend
    // Assuming backend exposes an endpoint /api/benchmarks (we didn't implement it yet, but UI can be ready)
    const mockResults: BenchmarkResult[] = [
      { task_id: "simple_fix", success: true, duration_seconds: 12.5, iterations: 2, timestamp: Date.now() - 10000 },
      { task_id: "medium_bug", success: false, duration_seconds: 45.2, iterations: 5, timestamp: Date.now() - 50000 },
    ];
    setResults(mockResults);
  }, []);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Benchmark Results</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {results.map((res, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h4 className="font-semibold">{res.task_id}</h4>
                <p className="text-sm text-gray-500">
                  {new Date(res.timestamp).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-medium">{res.duration_seconds}s</p>
                  <p className="text-xs text-gray-500">{res.iterations} iters</p>
                </div>
                <Badge variant={res.success ? "default" : "destructive"}>
                  {res.success ? "PASS" : "FAIL"}
                </Badge>
              </div>
            </div>
          ))}
          {results.length === 0 && <p className="text-center text-gray-500">No benchmarks run yet.</p>}
        </div>
      </CardContent>
    </Card>
  );
}

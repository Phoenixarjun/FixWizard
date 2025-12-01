"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export function SelfTestRunner() {
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const runSelfTest = async () => {
    setRunning(true);
    setStatus("Running self-test...");
    
    // Simulate API call
    setTimeout(() => {
      setRunning(false);
      setStatus("Self-test passed! (Mock)");
    }, 3000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Diagnostics</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">Run automatic self-test suite.</p>
          {status && <p className="text-sm font-medium mt-1">{status}</p>}
        </div>
        <Button onClick={runSelfTest} disabled={running}>
          {running && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {running ? "Running..." : "Run Self-Test"}
        </Button>
      </CardContent>
    </Card>
  );
}

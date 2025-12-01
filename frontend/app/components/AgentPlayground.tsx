"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export function AgentPlayground() {
  const [agent, setAgent] = useState("planner");
  const [input, setInput] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const runAgent = async () => {
    setLoading(true);
    setResponse(null);
    try {
      // Mock API call for now
      await new Promise(resolve => setTimeout(resolve, 1000));
      setResponse(JSON.stringify({ 
        status: "success", 
        agent: agent, 
        output: `Processed: ${input}`,
        timestamp: new Date().toISOString()
      }, null, 2));
    } catch (error) {
      setResponse(JSON.stringify({ error: "Failed to run agent" }, null, 2));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Agent Playground</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Select Agent</Label>
          <Select value={agent} onValueChange={setAgent}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="planner">Planner</SelectItem>
              <SelectItem value="analyst">Analyst</SelectItem>
              <SelectItem value="coder">Coder</SelectItem>
              <SelectItem value="tester">Tester</SelectItem>
              <SelectItem value="reviewer">Reviewer</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label>Input (Prompt/Context)</Label>
          <Textarea 
            placeholder="Enter input for the agent..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-[100px]"
          />
        </div>

        <div className="flex gap-2">
          <Button onClick={runAgent} disabled={loading}>
            {loading ? "Running..." : "Run Agent"}
          </Button>
          <Button variant="outline" onClick={() => setInput("")}>Clear</Button>
        </div>

        {response && (
          <div className="space-y-2">
            <Label>Response</Label>
            <pre className="bg-slate-950 text-slate-50 p-4 rounded-md overflow-auto max-h-[300px] text-xs">
              {response}
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Activity, Server, Zap } from "lucide-react";

export function ModelSelector({ onSelect }: { onSelect?: (model: string) => void }) {
  const [model, setModel] = useState("gpt-4o");
  const [status, setStatus] = useState("healthy");
  const [latency, setLatency] = useState(120);

  const handleValueChange = (val: string) => {
    setModel(val);
    if (onSelect) onSelect(val);
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium flex items-center justify-between">
          Model Configuration
          <Badge variant={status === "healthy" ? "default" : "destructive"} className="text-xs">
            {status === "healthy" ? "Online" : "Offline"}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select value={model} onValueChange={handleValueChange}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="gpt-4o">GPT-4o (OpenAI)</SelectItem>
            <SelectItem value="gemini-pro">Gemini Pro (Google)</SelectItem>
            <SelectItem value="llama3">Llama 3 (Ollama)</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Activity className="w-3 h-3" />
            <span>Latency: {latency}ms</span>
          </div>
          <div className="flex items-center gap-1">
            <Server className="w-3 h-3" />
            <span>Provider: {model.includes("gpt") ? "OpenAI" : model.includes("gemini") ? "Google" : "Local"}</span>
          </div>
        </div>

        <Button variant="secondary" size="sm" className="w-full">
          <Zap className="w-3 h-3 mr-2" />
          Test Connection
        </Button>
      </CardContent>
    </Card>
  );
}

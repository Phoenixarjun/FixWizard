"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { mockState, mockBenchmarks } from "@/lib/api"
import { cn } from "@/lib/utils"
import { Cpu, MemoryStick, Bot, Activity, Gauge } from "lucide-react"

interface GaugeProps {
  value: number
  label: string
  icon: React.ElementType
  color?: string
}

function TelemetryGauge({ value, label, icon: Icon, color = "text-primary" }: GaugeProps) {
  const circumference = 2 * Math.PI * 36
  const strokeDashoffset = circumference - (value / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="6" fill="none" className="text-secondary" />
          <circle
            cx="40"
            cy="40"
            r="36"
            stroke="currentColor"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            className={cn("transition-all duration-500", color)}
            style={{
              strokeDasharray: circumference,
              strokeDashoffset,
              filter: "drop-shadow(0 0 6px currentColor)",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Icon className={cn("w-5 h-5 mb-1", color)} />
          <span className="text-lg font-bold text-foreground">{value}%</span>
        </div>
      </div>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  )
}

export function TelemetryPanel() {
  const averageBenchmark = mockBenchmarks.reduce((acc, b) => acc + b.score, 0) / mockBenchmarks.length

  return (
    <div className="space-y-4">
      {/* System Status */}
      <Card className="bg-card border-border border-glow">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" />
            System Telemetry
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-around py-4">
            <TelemetryGauge value={mockState.telemetry.cpu} label="CPU Usage" icon={Cpu} color="text-primary" />
            <TelemetryGauge
              value={mockState.telemetry.memory}
              label="Memory"
              icon={MemoryStick}
              color="text-emerald-400"
            />
          </div>
        </CardContent>
      </Card>

      {/* Active Agents */}
      <Card className="bg-card border-border border-glow">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-primary" />
              Active Agents
            </div>
            <Badge variant="outline" className="border-primary/30 text-primary">
              {mockState.telemetry.activeAgents}/5
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {["Planner", "Analyst", "Coder", "Tester", "Reviewer"].map((agent, index) => (
              <div key={agent} className="flex items-center justify-between p-2 rounded bg-secondary/50">
                <span className="text-sm text-foreground">{agent}</span>
                <Badge
                  variant="outline"
                  className={cn(
                    "text-xs",
                    index < mockState.telemetry.activeAgents
                      ? "border-emerald-500/30 text-emerald-400"
                      : "border-muted text-muted-foreground",
                  )}
                >
                  {index < mockState.telemetry.activeAgents ? "Active" : "Idle"}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Benchmark Summary */}
      <Card className="bg-card border-border border-glow">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Gauge className="w-4 h-4 text-primary" />
            Benchmark Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-4">
            <div className="text-4xl font-bold text-gradient-cyan">{averageBenchmark.toFixed(1)}</div>
            <div className="text-xs text-muted-foreground mt-1">Average Score</div>
          </div>
          <Progress value={averageBenchmark} className="h-2 bg-secondary" />
          <div className="grid grid-cols-2 gap-2 mt-4">
            {mockBenchmarks.slice(0, 4).map((benchmark) => (
              <div key={benchmark.id} className="p-2 rounded bg-secondary/50 text-center">
                <div className="text-sm font-medium text-foreground">{benchmark.score}%</div>
                <div className="text-xs text-muted-foreground truncate">{benchmark.task}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { TaskInput } from "@/components/task-input"
import { ModelSelector } from "@/components/model-selector"
import { AgentTabs } from "@/components/agent-tabs"
import { TelemetryPanel } from "@/components/telemetry-panel"
import { api, mockState, mockBenchmarks } from "@/lib/api"
import { cn } from "@/lib/utils"
import { Play, RefreshCw, Database, FileText, Activity, CheckCircle2, Clock, Zap } from "lucide-react"

export default function DashboardPage() {
  const [threadId, setThreadId] = useState<string | null>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [status, setStatus] = useState<"idle" | "running" | "completed">("idle")

  const handleStartTask = async (task: string) => {
    setIsRunning(true)
    setStatus("running")
    
    // Start the task
    const response = await api.startFixWizard(task)
    
    if (response.data && !response.error) {
       // @ts-ignore - response.data is unknown type here but we know it has thread_id
       const tid = response.data.thread_id
       setThreadId(tid)
       
       // Trigger the run
       await api.runFixWizard(tid)
       
       // Start polling for state (simplified for this demo)
       const pollInterval = setInterval(async () => {
         const stateRes = await api.getState(tid)
         if (stateRes.data) {
            // Update UI with real state (not implemented fully in this file yet, but logic is here)
            // @ts-ignore
            if (stateRes.data.status === "completed" || stateRes.data.status === "failed") {
                setIsRunning(false)
                setStatus("completed")
                clearInterval(pollInterval)
            }
         }
       }, 2000)
    } else {
        setIsRunning(false)
        setStatus("idle")
        console.error("Failed to start task", response.error)
    }
  }

  const quickActions = [
    { icon: Play, label: "Run Self-Test", action: "self-test" },
    { icon: Database, label: "Rebuild FAISS", action: "rebuild-faiss" },
    { icon: FileText, label: "Generate Docs", action: "generate-docs" },
  ]

  return (
    <div className="min-h-screen pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
              Control <span className="text-gradient-cyan">Center</span>
            </h1>
            <p className="text-muted-foreground mt-1">Configure and monitor FixWizard operations</p>
          </div>
          <Badge
            variant="outline"
            className={cn(
              "flex items-center gap-2 px-4 py-2 text-sm",
              status === "idle" && "border-muted text-muted-foreground",
              status === "running" && "border-primary/50 text-primary glow-cyan-sm",
              status === "completed" && "border-emerald-500/50 text-emerald-400",
            )}
          >
            {status === "idle" && <Clock className="w-4 h-4" />}
            {status === "running" && <Activity className="w-4 h-4 animate-pulse" />}
            {status === "completed" && <CheckCircle2 className="w-4 h-4" />}
            {status === "idle" && "Ready"}
            {status === "running" && "Processing"}
            {status === "completed" && "Completed"}
          </Badge>
        </div>

        {/* Three Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel - Controls */}
          <div className="lg:col-span-3 space-y-4">
            {/* Task Input Card */}
            <Card className="bg-card border-border border-glow">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Zap className="w-4 h-4 text-primary" />
                  Task Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <TaskInput onSubmit={handleStartTask} isLoading={isRunning} />

                <Separator className="bg-border" />

                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Model</label>
                  <ModelSelector />
                </div>
              </CardContent>
            </Card>

            {/* Status Card */}
            <Card className="bg-card border-border border-glow">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Activity className="w-4 h-4 text-primary" />
                  Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">State</span>
                    <Badge
                      variant="outline"
                      className={cn(
                        "capitalize",
                        mockState.status === "idle"
                          ? "border-muted text-muted-foreground"
                          : "border-primary/30 text-primary",
                      )}
                    >
                      {mockState.status}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Last Run</span>
                    <span className="text-sm text-foreground">{new Date(mockState.lastRun).toLocaleTimeString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Active Agent</span>
                    <span className="text-sm text-foreground">{mockState.currentAgent || "None"}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Benchmark Summary */}
            <Card className="bg-card border-border border-glow">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Benchmark Results
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {mockBenchmarks.slice(0, 3).map((benchmark) => (
                    <div key={benchmark.id} className="flex items-center justify-between p-2 rounded bg-secondary/50">
                      <span className="text-sm text-foreground truncate flex-1">{benchmark.task}</span>
                      <Badge
                        variant="outline"
                        className={cn(
                          "ml-2",
                          benchmark.score >= 90
                            ? "border-emerald-500/30 text-emerald-400"
                            : "border-primary/30 text-primary",
                        )}
                      >
                        {benchmark.score}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-card border-border border-glow">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-primary" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {quickActions.map((action) => (
                    <Button
                      key={action.action}
                      variant="outline"
                      className="w-full justify-start border-border hover:border-primary/50 hover:bg-secondary bg-transparent"
                    >
                      <action.icon className="w-4 h-4 mr-2 text-primary" />
                      {action.label}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Center Panel - Agent Views */}
          <div className="lg:col-span-6">
            <AgentTabs />
          </div>

          {/* Right Panel - Telemetry */}
          <div className="lg:col-span-3">
            <TelemetryPanel />
          </div>
        </div>
      </div>
    </div>
  )
}

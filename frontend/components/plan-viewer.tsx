"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { mockPlan } from "@/lib/api"
import { cn } from "@/lib/utils"
import { CheckCircle2, Circle, Loader2, Clock } from "lucide-react"

const statusConfig = {
  completed: {
    icon: CheckCircle2,
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
    label: "Completed",
  },
  "in-progress": {
    icon: Loader2,
    color: "text-primary",
    bgColor: "bg-primary/10",
    label: "In Progress",
    animate: true,
  },
  pending: {
    icon: Circle,
    color: "text-muted-foreground",
    bgColor: "bg-muted",
    label: "Pending",
  },
}

const agentColors: Record<string, string> = {
  planner: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  analyst: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  coder: "bg-primary/20 text-primary border-primary/30",
  tester: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  reviewer: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
}

export function PlanViewer() {
  return (
    <Card className="bg-card border-border border-glow">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <span className="text-gradient-cyan">Implementation Plan</span>
          <Badge variant="outline" className="border-primary/30 text-primary">
            {mockPlan.steps.filter((s) => s.status === "completed").length}/{mockPlan.steps.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-3">
            {mockPlan.steps.map((step, index) => {
              const config = statusConfig[step.status as keyof typeof statusConfig]
              const Icon = config.icon

              return (
                <div
                  key={step.id}
                  className={cn(
                    "flex items-start gap-4 p-4 rounded-lg border transition-all duration-200",
                    step.status === "in-progress"
                      ? "bg-primary/5 border-primary/30"
                      : "bg-secondary/50 border-border hover:border-primary/20",
                  )}
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className={cn("w-8 h-8 rounded-full flex items-center justify-center", config.bgColor)}>
                      <Icon className={cn("w-4 h-4", config.color, config.animate && "animate-spin")} />
                    </div>
                    {index < mockPlan.steps.length - 1 && <div className="w-px h-full min-h-[20px] bg-border" />}
                  </div>

                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-foreground">{step.title}</h4>
                      <Badge variant="outline" className={cn("capitalize text-xs", agentColors[step.agent])}>
                        {step.agent}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>{config.label}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

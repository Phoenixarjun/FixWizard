"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Progress } from "@/components/ui/progress"
import { mockTests } from "@/lib/api"
import { cn } from "@/lib/utils"
import { CheckCircle2, XCircle, MinusCircle, Clock } from "lucide-react"

const statusConfig = {
  passed: {
    icon: CheckCircle2,
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
  },
  failed: {
    icon: XCircle,
    color: "text-red-400",
    bgColor: "bg-red-400/10",
  },
  skipped: {
    icon: MinusCircle,
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
  },
}

export function TestResults() {
  const passRate = Math.round((mockTests.passed / mockTests.total) * 100)

  return (
    <Card className="bg-card border-border border-glow">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <span className="text-gradient-cyan">Test Results</span>
          <Badge
            variant="outline"
            className={cn(
              "border",
              passRate >= 90
                ? "border-emerald-500/30 text-emerald-400"
                : passRate >= 70
                  ? "border-amber-500/30 text-amber-400"
                  : "border-red-500/30 text-red-400",
            )}
          >
            {passRate}% pass rate
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Summary Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="p-3 rounded-lg bg-secondary/50 border border-border text-center">
            <div className="text-2xl font-bold text-foreground">{mockTests.total}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </div>
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-center">
            <div className="text-2xl font-bold text-emerald-400">{mockTests.passed}</div>
            <div className="text-xs text-emerald-400/70">Passed</div>
          </div>
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-center">
            <div className="text-2xl font-bold text-red-400">{mockTests.failed}</div>
            <div className="text-xs text-red-400/70">Failed</div>
          </div>
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-center">
            <div className="text-2xl font-bold text-amber-400">{mockTests.skipped}</div>
            <div className="text-xs text-amber-400/70">Skipped</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2 text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-3 h-3" />
              {mockTests.duration}
            </span>
          </div>
          <Progress value={passRate} className="h-2 bg-secondary" />
        </div>

        {/* Test List */}
        <ScrollArea className="h-[250px]">
          <div className="space-y-2">
            {mockTests.results.map((test, index) => {
              const config = statusConfig[test.status as keyof typeof statusConfig]
              const Icon = config.icon

              return (
                <div
                  key={index}
                  className={cn(
                    "flex items-start gap-3 p-3 rounded-lg border transition-all duration-200",
                    test.status === "failed"
                      ? "bg-red-500/5 border-red-500/30"
                      : "bg-secondary/50 border-border hover:border-primary/20",
                  )}
                >
                  <div className={cn("p-1 rounded", config.bgColor)}>
                    <Icon className={cn("w-4 h-4", config.color)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-foreground truncate">{test.name}</span>
                      <span className="text-xs text-muted-foreground ml-2">{test.duration}</span>
                    </div>
                    {test.error && <p className="text-sm text-red-400 mt-1">{test.error}</p>}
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

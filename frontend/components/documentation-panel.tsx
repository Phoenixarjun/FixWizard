"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { mockDocContent } from "@/lib/api"
import { BookOpen } from "lucide-react"

export function DocumentationPanel() {
  return (
    <Card className="bg-card border-border border-glow">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" />
          <span className="text-gradient-cyan">Generated Documentation</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="prose prose-invert prose-sm max-w-none">
            <div className="space-y-4 text-foreground">
              {mockDocContent.split("\n").map((line, index) => {
                if (line.startsWith("# ")) {
                  return (
                    <h1 key={index} className="text-2xl font-bold text-primary mt-6 first:mt-0">
                      {line.replace("# ", "")}
                    </h1>
                  )
                }
                if (line.startsWith("## ")) {
                  return (
                    <h2 key={index} className="text-xl font-semibold text-primary/90 mt-6">
                      {line.replace("## ", "")}
                    </h2>
                  )
                }
                if (line.startsWith("### ")) {
                  return (
                    <h3 key={index} className="text-lg font-medium text-primary/80 mt-4">
                      {line.replace("### ", "")}
                    </h3>
                  )
                }
                if (line.startsWith("- **")) {
                  const match = line.match(/- \*\*(.+?)\*\* - (.+)/)
                  if (match) {
                    return (
                      <div key={index} className="flex items-start gap-2 pl-4">
                        <span className="text-primary">•</span>
                        <span>
                          <strong className="text-foreground">{match[1]}</strong>
                          <span className="text-muted-foreground"> - {match[2]}</span>
                        </span>
                      </div>
                    )
                  }
                }
                if (line.match(/^\d+\./)) {
                  return (
                    <div key={index} className="flex items-start gap-2 pl-4 text-muted-foreground">
                      <span className="text-primary font-mono">{line.split(".")[0]}.</span>
                      <span>{line.split(".").slice(1).join(".").trim()}</span>
                    </div>
                  )
                }
                if (line.trim() && !line.startsWith("-")) {
                  return (
                    <p key={index} className="text-muted-foreground leading-relaxed">
                      {line}
                    </p>
                  )
                }
                return null
              })}
            </div>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

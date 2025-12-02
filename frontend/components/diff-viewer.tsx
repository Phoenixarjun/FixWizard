"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { mockDiff } from "@/lib/api"
import { cn } from "@/lib/utils"
import { FileCode, Columns, Rows, Plus, Minus } from "lucide-react"

export function DiffViewer() {
  const [viewMode, setViewMode] = useState<"unified" | "split">("unified")

  return (
    <Card className="bg-card border-border border-glow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <span className="text-gradient-cyan">Code Changes</span>
            <Badge variant="outline" className="border-primary/30 text-primary">
              {mockDiff.files.length} files
            </Badge>
          </CardTitle>
          <div className="flex items-center gap-1 p-1 bg-secondary rounded-lg">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode("unified")}
              className={cn("h-7 px-2", viewMode === "unified" && "bg-primary/10 text-primary")}
            >
              <Rows className="w-4 h-4 mr-1" />
              Unified
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode("split")}
              className={cn("h-7 px-2", viewMode === "split" && "bg-primary/10 text-primary")}
            >
              <Columns className="w-4 h-4 mr-1" />
              Split
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px]">
          {mockDiff.files.map((file) => (
            <div key={file.filename} className="mb-6 last:mb-0">
              <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-t-lg border border-b-0 border-border">
                <div className="flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-primary" />
                  <span className="font-mono text-sm text-foreground">{file.filename}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Plus className="w-3 h-3" />
                    {file.additions}
                  </span>
                  <span className="flex items-center gap-1 text-red-400">
                    <Minus className="w-3 h-3" />
                    {file.deletions}
                  </span>
                </div>
              </div>
              <div className="border border-border rounded-b-lg overflow-hidden bg-background/50">
                {file.hunks.map((hunk, hunkIndex) => (
                  <div key={hunkIndex} className="font-mono text-sm">
                    <div className="px-4 py-1 bg-secondary/30 text-muted-foreground text-xs">
                      @@ -{hunk.oldStart},4 +{hunk.newStart},4 @@
                    </div>
                    {hunk.changes.map((change, changeIndex) => (
                      <div
                        key={changeIndex}
                        className={cn(
                          "px-4 py-0.5 border-l-2 flex items-start gap-2",
                          change.type === "addition" && "bg-emerald-500/10 border-emerald-500 text-emerald-300",
                          change.type === "deletion" && "bg-red-500/10 border-red-500 text-red-300",
                          change.type === "context" && "bg-transparent border-transparent text-muted-foreground",
                        )}
                      >
                        <span className="w-4 text-center select-none">
                          {change.type === "addition" && "+"}
                          {change.type === "deletion" && "-"}
                          {change.type === "context" && " "}
                        </span>
                        <span className="flex-1">{change.content}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

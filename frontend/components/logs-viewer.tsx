"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { mockLogs } from "@/lib/api"
import { cn } from "@/lib/utils"
import { Search, Filter, ChevronDown, Terminal } from "lucide-react"

const levelColors = {
  info: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  debug: "bg-slate-500/20 text-slate-400 border-slate-500/30",
  warn: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  error: "bg-red-500/20 text-red-400 border-red-500/30",
}

const agents = ["all", "planner", "analyst", "coder", "tester", "reviewer"]

export function LogsViewer() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedAgent, setSelectedAgent] = useState("all")

  const filteredLogs = mockLogs.filter((log) => {
    const matchesSearch =
      log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.agent.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesAgent = selectedAgent === "all" || log.agent === selectedAgent
    return matchesSearch && matchesAgent
  })

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  return (
    <Card className="bg-card border-border border-glow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Terminal className="w-5 h-5 text-primary" />
            <span className="text-gradient-cyan">System Logs</span>
          </CardTitle>
          <Badge variant="outline" className="border-primary/30 text-primary">
            {filteredLogs.length} entries
          </Badge>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mt-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search logs..."
              className="pl-9 bg-input border-border focus:border-primary/50"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="border-border hover:border-primary/50 hover:bg-secondary bg-transparent"
              >
                <Filter className="w-4 h-4 mr-2" />
                {selectedAgent === "all" ? "All Agents" : selectedAgent}
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-card border-border">
              {agents.map((agent) => (
                <DropdownMenuItem
                  key={agent}
                  onClick={() => setSelectedAgent(agent)}
                  className={cn("cursor-pointer capitalize", selectedAgent === agent && "text-primary bg-primary/10")}
                >
                  {agent === "all" ? "All Agents" : agent}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[320px]">
          <div className="space-y-1 font-mono text-sm">
            {filteredLogs.map((log, index) => (
              <div key={index} className="flex items-start gap-3 p-2 rounded hover:bg-secondary/50 transition-colors">
                <span className="text-muted-foreground text-xs whitespace-nowrap">{formatTime(log.timestamp)}</span>
                <Badge
                  variant="outline"
                  className={cn("text-xs capitalize", levelColors[log.level as keyof typeof levelColors])}
                >
                  {log.level}
                </Badge>
                <Badge variant="outline" className="text-xs capitalize border-primary/30 text-primary">
                  {log.agent}
                </Badge>
                <span className="text-foreground flex-1">{log.message}</span>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

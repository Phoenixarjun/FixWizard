"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { api, mockLogs, mockBenchmarks, mockSnapshots } from "@/lib/api"
import { cn } from "@/lib/utils"
import {
  Play,
  ChevronDown,
  Search,
  Filter,
  Download,
  Upload,
  Clock,
  Terminal,
  FlaskConical,
  Camera,
  Loader2,
  Bot,
  CheckCircle2,
  XCircle,
} from "lucide-react"

const agents = [
  { id: "planner", name: "Planner Agent" },
  { id: "analyst", name: "Analyst Agent" },
  { id: "coder", name: "Coder Agent" },
  { id: "tester", name: "Tester Agent" },
  { id: "reviewer", name: "Reviewer Agent" },
]

const benchmarkTasks = [
  { id: "code-gen", name: "Code Generation" },
  { id: "bug-detection", name: "Bug Detection" },
  { id: "test-gen", name: "Test Generation" },
  { id: "documentation", name: "Documentation" },
  { id: "refactoring", name: "Refactoring" },
]

const levelColors = {
  info: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  debug: "bg-slate-500/20 text-slate-400 border-slate-500/30",
  warn: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  error: "bg-red-500/20 text-red-400 border-red-500/30",
}

export function DeveloperDashboard() {
  const [selectedAgent, setSelectedAgent] = useState(agents[0])
  const [agentInput, setAgentInput] = useState("")
  const [agentOutput, setAgentOutput] = useState<object | null>(null)
  const [isAgentRunning, setIsAgentRunning] = useState(false)

  const [logSearch, setLogSearch] = useState("")
  const [logAgentFilter, setLogAgentFilter] = useState("all")

  const [selectedBenchmark, setSelectedBenchmark] = useState(benchmarkTasks[0])
  const [isBenchmarkRunning, setIsBenchmarkRunning] = useState(false)

  const [snapshotDescription, setSnapshotDescription] = useState("")

  const handleRunAgent = async () => {
    if (!agentInput.trim()) return
    setIsAgentRunning(true)
    const result = await api.runAgent(selectedAgent.id, agentInput)
    setAgentOutput(result.data)
    setIsAgentRunning(false)
  }

  const handleRunBenchmark = async () => {
    setIsBenchmarkRunning(true)
    await api.runBenchmark(selectedBenchmark.id)
    setTimeout(() => {
      setIsBenchmarkRunning(false)
    }, 2000)
  }

  const handleCreateSnapshot = async () => {
    if (!snapshotDescription.trim()) return
    await api.createSnapshot(snapshotDescription)
    setSnapshotDescription("")
  }

  const filteredLogs = mockLogs.filter((log) => {
    const matchesSearch =
      log.message.toLowerCase().includes(logSearch.toLowerCase()) ||
      log.agent.toLowerCase().includes(logSearch.toLowerCase())
    const matchesAgent = logAgentFilter === "all" || log.agent === logAgentFilter
    return matchesSearch && matchesAgent
  })

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <Tabs defaultValue="playground" className="space-y-6">
      <TabsList className="bg-secondary border border-border rounded-lg p-1 grid grid-cols-4 gap-1 w-full max-w-2xl">
        <TabsTrigger
          value="playground"
          className="flex items-center gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:glow-cyan-sm"
        >
          <Bot className="w-4 h-4" />
          <span className="hidden sm:inline">Playground</span>
        </TabsTrigger>
        <TabsTrigger
          value="logs"
          className="flex items-center gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:glow-cyan-sm"
        >
          <Terminal className="w-4 h-4" />
          <span className="hidden sm:inline">Logs</span>
        </TabsTrigger>
        <TabsTrigger
          value="snapshots"
          className="flex items-center gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:glow-cyan-sm"
        >
          <Camera className="w-4 h-4" />
          <span className="hidden sm:inline">Snapshots</span>
        </TabsTrigger>
        <TabsTrigger
          value="benchmarks"
          className="flex items-center gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:glow-cyan-sm"
        >
          <FlaskConical className="w-4 h-4" />
          <span className="hidden sm:inline">Benchmarks</span>
        </TabsTrigger>
      </TabsList>

      {/* Agent Playground */}
      <TabsContent value="playground">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Panel */}
          <Card className="bg-card border-border border-glow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Bot className="w-4 h-4 text-primary" />
                Agent Playground
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Select Agent</label>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-between border-border hover:border-primary/50 bg-transparent"
                    >
                      {selectedAgent.name}
                      <ChevronDown className="w-4 h-4 ml-2" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 bg-card border-border">
                    {agents.map((agent) => (
                      <DropdownMenuItem
                        key={agent.id}
                        onClick={() => setSelectedAgent(agent)}
                        className={cn("cursor-pointer", selectedAgent.id === agent.id && "text-primary bg-primary/10")}
                      >
                        {agent.name}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Input</label>
                <Textarea
                  value={agentInput}
                  onChange={(e) => setAgentInput(e.target.value)}
                  placeholder="Enter agent input..."
                  className="min-h-[200px] bg-input border-border focus:border-primary/50 font-mono text-sm"
                />
              </div>

              <Button
                onClick={handleRunAgent}
                disabled={!agentInput.trim() || isAgentRunning}
                className="w-full gradient-cyan text-background hover:opacity-90 glow-cyan-sm"
              >
                {isAgentRunning ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Running Agent
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Run {selectedAgent.name}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Output Panel */}
          <Card className="bg-card border-border border-glow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Terminal className="w-4 h-4 text-primary" />
                JSON Output
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <pre className="text-sm font-mono text-foreground p-4 bg-background/50 rounded-lg border border-border">
                  {agentOutput ? JSON.stringify(agentOutput, null, 2) : "// Output will appear here"}
                </pre>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </TabsContent>

      {/* Logs Panel */}
      <TabsContent value="logs">
        <Card className="bg-card border-border border-glow">
          <CardHeader className="pb-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <CardTitle className="text-sm flex items-center gap-2">
                <Terminal className="w-4 h-4 text-primary" />
                System Logs
                <Badge variant="outline" className="border-primary/30 text-primary ml-2">
                  {filteredLogs.length} entries
                </Badge>
              </CardTitle>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={logSearch}
                    onChange={(e) => setLogSearch(e.target.value)}
                    placeholder="Search logs..."
                    className="pl-9 bg-input border-border focus:border-primary/50"
                  />
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="border-border hover:border-primary/50 bg-transparent">
                      <Filter className="w-4 h-4 mr-2" />
                      {logAgentFilter === "all" ? "All" : logAgentFilter}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-card border-border">
                    <DropdownMenuItem
                      onClick={() => setLogAgentFilter("all")}
                      className={cn("cursor-pointer", logAgentFilter === "all" && "text-primary bg-primary/10")}
                    >
                      All Agents
                    </DropdownMenuItem>
                    {agents.map((agent) => (
                      <DropdownMenuItem
                        key={agent.id}
                        onClick={() => setLogAgentFilter(agent.id)}
                        className={cn(
                          "cursor-pointer capitalize",
                          logAgentFilter === agent.id && "text-primary bg-primary/10",
                        )}
                      >
                        {agent.id}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px]">
              <div className="space-y-1 font-mono text-sm">
                {filteredLogs.map((log, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-2 rounded hover:bg-secondary/50 transition-colors"
                  >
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
      </TabsContent>

      {/* Snapshots Panel */}
      <TabsContent value="snapshots">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Create Snapshot */}
          <Card className="bg-card border-border border-glow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Camera className="w-4 h-4 text-primary" />
                Create Snapshot
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Description</label>
                <Input
                  value={snapshotDescription}
                  onChange={(e) => setSnapshotDescription(e.target.value)}
                  placeholder="Enter snapshot description..."
                  className="bg-input border-border focus:border-primary/50"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleCreateSnapshot}
                  disabled={!snapshotDescription.trim()}
                  className="flex-1 gradient-cyan text-background hover:opacity-90"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Create Snapshot
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Snapshots Table */}
          <Card className="bg-card border-border border-glow lg:col-span-2">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                Snapshot History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground">ID</TableHead>
                    <TableHead className="text-muted-foreground">Timestamp</TableHead>
                    <TableHead className="text-muted-foreground">Description</TableHead>
                    <TableHead className="text-muted-foreground">Size</TableHead>
                    <TableHead className="text-muted-foreground text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockSnapshots.map((snapshot) => (
                    <TableRow key={snapshot.id} className="border-border hover:bg-secondary/50">
                      <TableCell className="font-mono text-sm text-primary">{snapshot.id}</TableCell>
                      <TableCell className="text-muted-foreground">{formatDate(snapshot.timestamp)}</TableCell>
                      <TableCell className="text-foreground">{snapshot.description}</TableCell>
                      <TableCell className="text-muted-foreground">{snapshot.size}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-border hover:border-primary/50 hover:bg-secondary bg-transparent"
                          onClick={() => api.restoreSnapshot(snapshot.id)}
                        >
                          <Upload className="w-3 h-3 mr-1" />
                          Restore
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </TabsContent>

      {/* Benchmarks Panel */}
      <TabsContent value="benchmarks">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Run Benchmark */}
          <Card className="bg-card border-border border-glow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-primary" />
                Run Benchmark
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Select Task</label>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-between border-border hover:border-primary/50 bg-transparent"
                    >
                      {selectedBenchmark.name}
                      <ChevronDown className="w-4 h-4 ml-2" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 bg-card border-border">
                    {benchmarkTasks.map((task) => (
                      <DropdownMenuItem
                        key={task.id}
                        onClick={() => setSelectedBenchmark(task)}
                        className={cn(
                          "cursor-pointer",
                          selectedBenchmark.id === task.id && "text-primary bg-primary/10",
                        )}
                      >
                        {task.name}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <Button
                onClick={handleRunBenchmark}
                disabled={isBenchmarkRunning}
                className="w-full gradient-cyan text-background hover:opacity-90"
              >
                {isBenchmarkRunning ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Running Benchmark
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Run Benchmark
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Benchmark Results */}
          <Card className="bg-card border-border border-glow lg:col-span-2">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                Benchmark Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground">Task</TableHead>
                    <TableHead className="text-muted-foreground">Score</TableHead>
                    <TableHead className="text-muted-foreground">Duration</TableHead>
                    <TableHead className="text-muted-foreground text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockBenchmarks.map((benchmark) => (
                    <TableRow key={benchmark.id} className="border-border hover:bg-secondary/50">
                      <TableCell className="text-foreground font-medium">{benchmark.task}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn(
                            benchmark.score >= 90
                              ? "border-emerald-500/30 text-emerald-400"
                              : benchmark.score >= 70
                                ? "border-amber-500/30 text-amber-400"
                                : "border-red-500/30 text-red-400",
                          )}
                        >
                          {benchmark.score}%
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{benchmark.duration}</TableCell>
                      <TableCell className="text-right">
                        {benchmark.status === "passed" ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 inline" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-400 inline" />
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </TabsContent>
    </Tabs>
  )
}

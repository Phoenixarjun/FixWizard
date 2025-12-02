"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PlanViewer } from "./plan-viewer"
import { DiffViewer } from "./diff-viewer"
import { TestResults } from "./test-results"
import { DocumentationPanel } from "./documentation-panel"
import { LogsViewer } from "./logs-viewer"
import { FileCode2, GitCompare, TestTube, BookOpen, ScrollText } from "lucide-react"

interface AgentTabsProps {
  className?: string
}

export function AgentTabs({ className }: AgentTabsProps) {
  return (
    <Tabs defaultValue="plan" className={className}>
      <TabsList className="w-full bg-secondary border border-border rounded-lg p-1 grid grid-cols-5 gap-1">
        <TabsTrigger
          value="plan"
          className="flex items-center gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:glow-cyan-sm"
        >
          <FileCode2 className="w-4 h-4" />
          <span className="hidden sm:inline">Plan</span>
        </TabsTrigger>
        <TabsTrigger
          value="diff"
          className="flex items-center gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:glow-cyan-sm"
        >
          <GitCompare className="w-4 h-4" />
          <span className="hidden sm:inline">Changes</span>
        </TabsTrigger>
        <TabsTrigger
          value="tests"
          className="flex items-center gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:glow-cyan-sm"
        >
          <TestTube className="w-4 h-4" />
          <span className="hidden sm:inline">Tests</span>
        </TabsTrigger>
        <TabsTrigger
          value="docs"
          className="flex items-center gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:glow-cyan-sm"
        >
          <BookOpen className="w-4 h-4" />
          <span className="hidden sm:inline">Docs</span>
        </TabsTrigger>
        <TabsTrigger
          value="logs"
          className="flex items-center gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:glow-cyan-sm"
        >
          <ScrollText className="w-4 h-4" />
          <span className="hidden sm:inline">Logs</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="plan" className="mt-4">
        <PlanViewer />
      </TabsContent>
      <TabsContent value="diff" className="mt-4">
        <DiffViewer />
      </TabsContent>
      <TabsContent value="tests" className="mt-4">
        <TestResults />
      </TabsContent>
      <TabsContent value="docs" className="mt-4">
        <DocumentationPanel />
      </TabsContent>
      <TabsContent value="logs" className="mt-4">
        <LogsViewer />
      </TabsContent>
    </Tabs>
  )
}

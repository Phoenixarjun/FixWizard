"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  BookOpen,
  Search,
  ChevronRight,
  Home,
  Settings,
  Bot,
  Code,
  HelpCircle,
  ExternalLink,
  ArrowRight,
  Layers,
  Play,
  CheckCircle2,
  AlertCircle,
  Info,
} from "lucide-react"

interface DocSection {
  id: string
  title: string
  icon: React.ElementType
  content: React.ReactNode
}

const docSections: DocSection[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    icon: Home,
    content: (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary mb-4">Getting Started with FixWizard</h1>
          <p className="text-muted-foreground leading-relaxed text-lg">
            FixWizard is an autonomous deep coding system that leverages multi-agent reasoning to analyze, plan,
            implement, test, and review code changes automatically.
          </p>
        </div>

        <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground">Prerequisites</h4>
              <p className="text-sm text-muted-foreground mt-1">
                Ensure you have Node.js 18+ and a compatible LLM API key configured.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-primary/90 mb-4">Quick Start</h2>
          <div className="space-y-4">
            {[
              {
                step: 1,
                title: "Configure your project",
                desc: "Set up the FixWizard configuration file in your repository",
              },
              {
                step: 2,
                title: "Describe your task",
                desc: "Use natural language to describe what you want to achieve",
              },
              { step: 3, title: "Start FixWizard", desc: "Let the agents work their magic on your codebase" },
              { step: 4, title: "Review changes", desc: "Examine the proposed changes and approve them" },
            ].map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50 border border-border"
              >
                <div className="w-8 h-8 rounded-full gradient-cyan flex items-center justify-center text-background font-bold text-sm">
                  {item.step}
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{item.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-primary/90 mb-4">Installation</h2>
          <div className="bg-background/50 rounded-lg border border-border overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 bg-secondary/50 border-b border-border">
              <span className="text-sm text-muted-foreground">Terminal</span>
              <Badge variant="outline" className="border-primary/30 text-primary text-xs">
                npm
              </Badge>
            </div>
            <pre className="p-4 font-mono text-sm text-foreground overflow-x-auto">
              <code>{`npm install @fixwizard/core @fixwizard/agents
npx fixwizard init`}</code>
            </pre>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "configuration",
    title: "Configuration",
    icon: Settings,
    content: (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary mb-4">Configuration</h1>
          <p className="text-muted-foreground leading-relaxed text-lg">
            FixWizard uses a configuration file to customize its behavior for your project.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-primary/90 mb-4">Configuration File</h2>
          <p className="text-muted-foreground mb-4">
            Create a <code className="px-2 py-1 bg-secondary rounded text-primary">fixwizard.config.js</code> file in
            your project root:
          </p>
          <div className="bg-background/50 rounded-lg border border-border overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 bg-secondary/50 border-b border-border">
              <span className="text-sm text-muted-foreground">fixwizard.config.js</span>
              <Badge variant="outline" className="border-primary/30 text-primary text-xs">
                JavaScript
              </Badge>
            </div>
            <pre className="p-4 font-mono text-sm text-foreground overflow-x-auto">
              <code>{`module.exports = {
  // Model configuration
  model: 'gpt-4-turbo',
  
  // Agent settings
  agents: {
    planner: { enabled: true },
    analyst: { enabled: true },
    coder: { enabled: true },
    tester: { enabled: true },
    reviewer: { enabled: true },
  },
  
  // Project paths
  paths: {
    src: './src',
    tests: './tests',
    docs: './docs',
  },
  
  // Feature flags
  features: {
    autoTest: true,
    autoDoc: true,
    faissIndex: true,
  }
};`}</code>
            </pre>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-primary/90 mb-4">Environment Variables</h2>
          <div className="space-y-2">
            {[
              { name: "FIXWIZARD_API_KEY", desc: "Your FixWizard API key for authentication", required: true },
              { name: "OPENAI_API_KEY", desc: "OpenAI API key for GPT models", required: true },
              { name: "ANTHROPIC_API_KEY", desc: "Anthropic API key for Claude models", required: false },
              { name: "FIXWIZARD_LOG_LEVEL", desc: "Logging level (debug, info, warn, error)", required: false },
            ].map((env) => (
              <div
                key={env.name}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 border border-border"
              >
                <div className="flex items-center gap-3">
                  <code className="text-sm text-primary font-mono">{env.name}</code>
                  {env.required && (
                    <Badge variant="outline" className="border-amber-500/30 text-amber-400 text-xs">
                      Required
                    </Badge>
                  )}
                </div>
                <span className="text-sm text-muted-foreground">{env.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "agents",
    title: "Agent System",
    icon: Bot,
    content: (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary mb-4">Agent System</h1>
          <p className="text-muted-foreground leading-relaxed text-lg">
            FixWizard uses a multi-agent architecture where specialized AI agents collaborate to complete complex coding
            tasks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              name: "Planner",
              icon: Layers,
              desc: "Creates comprehensive implementation strategies and breaks down complex tasks",
              color: "violet",
            },
            {
              name: "Analyst",
              icon: Search,
              desc: "Analyzes codebase structure, dependencies, and identifies patterns",
              color: "blue",
            },
            {
              name: "Coder",
              icon: Code,
              desc: "Implements code changes following best practices and style guides",
              color: "cyan",
            },
            { name: "Tester", icon: Play, desc: "Generates and executes comprehensive test suites", color: "amber" },
            {
              name: "Reviewer",
              icon: CheckCircle2,
              desc: "Validates changes for quality, security, and performance",
              color: "emerald",
            },
          ].map((agent) => (
            <div
              key={agent.name}
              className="p-4 rounded-lg bg-secondary/50 border border-border hover:border-primary/30 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    agent.color === "cyan" ? "bg-primary/20" : `bg-${agent.color}-500/20`,
                  )}
                >
                  <agent.icon
                    className={cn("w-5 h-5", agent.color === "cyan" ? "text-primary" : `text-${agent.color}-400`)}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{agent.name} Agent</h3>
                  <p className="text-sm text-muted-foreground mt-1">{agent.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-xl font-semibold text-primary/90 mb-4">Agent Communication</h2>
          <p className="text-muted-foreground mb-4">
            Agents communicate through a shared context and message-passing system:
          </p>
          <div className="bg-background/50 rounded-lg border border-border overflow-hidden">
            <pre className="p-4 font-mono text-sm text-foreground overflow-x-auto">
              <code>{`// Agent message flow
Planner → [Task Plan] → Analyst
Analyst → [Code Analysis] → Coder
Coder → [Implementation] → Tester
Tester → [Test Results] → Reviewer
Reviewer → [Validation] → Final Output`}</code>
            </pre>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "api-reference",
    title: "API Reference",
    icon: Code,
    content: (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary mb-4">API Reference</h1>
          <p className="text-muted-foreground leading-relaxed text-lg">
            Complete reference for the FixWizard REST API endpoints.
          </p>
        </div>

        <div className="space-y-4">
          {[
            { method: "POST", endpoint: "/fixwizard/start", desc: "Start a new FixWizard task" },
            { method: "POST", endpoint: "/fixwizard/run", desc: "Execute the current task" },
            { method: "GET", endpoint: "/fixwizard/state", desc: "Get current system state" },
            { method: "GET", endpoint: "/fixwizard/docs", desc: "List available documentation" },
            { method: "POST", endpoint: "/fixwizard/select-model", desc: "Select the AI model to use" },
            { method: "GET", endpoint: "/logs", desc: "Retrieve system logs" },
            { method: "GET", endpoint: "/benchmarks", desc: "Get benchmark results" },
            { method: "POST", endpoint: "/snapshots", desc: "Create a system snapshot" },
          ].map((api) => (
            <div key={api.endpoint} className="p-4 rounded-lg bg-secondary/50 border border-border">
              <div className="flex items-center gap-3 mb-2">
                <Badge
                  variant="outline"
                  className={cn(
                    "font-mono text-xs",
                    api.method === "GET" ? "border-emerald-500/30 text-emerald-400" : "border-primary/30 text-primary",
                  )}
                >
                  {api.method}
                </Badge>
                <code className="text-sm text-foreground font-mono">{api.endpoint}</code>
              </div>
              <p className="text-sm text-muted-foreground">{api.desc}</p>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-xl font-semibold text-primary/90 mb-4">Example Request</h2>
          <div className="bg-background/50 rounded-lg border border-border overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 bg-secondary/50 border-b border-border">
              <span className="text-sm text-muted-foreground">Start Task</span>
              <Badge variant="outline" className="border-primary/30 text-primary text-xs">
                cURL
              </Badge>
            </div>
            <pre className="p-4 font-mono text-sm text-foreground overflow-x-auto">
              <code>{`curl -X POST https://api.fixwizard.dev/fixwizard/start \\
  -H "Authorization: Bearer $FIXWIZARD_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"task": "Refactor the Button component to use TypeScript"}'`}</code>
            </pre>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    icon: HelpCircle,
    content: (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary mb-4">Troubleshooting</h1>
          <p className="text-muted-foreground leading-relaxed text-lg">
            Common issues and their solutions when using FixWizard.
          </p>
        </div>

        <div className="space-y-4">
          {[
            {
              title: "Connection timeout errors",
              solution:
                "Check your network connection and ensure the API endpoint is accessible. Try increasing the timeout in your configuration.",
              severity: "error",
            },
            {
              title: "Agent not responding",
              solution:
                "Verify that the agent is enabled in your configuration and that you have sufficient API credits.",
              severity: "warn",
            },
            {
              title: "FAISS index out of sync",
              solution: "Run the 'Rebuild FAISS' action from the dashboard to regenerate the vector index.",
              severity: "info",
            },
            {
              title: "Model rate limiting",
              solution:
                "Consider switching to a different model or implementing request batching to avoid rate limits.",
              severity: "warn",
            },
          ].map((issue, index) => (
            <div key={index} className="p-4 rounded-lg bg-secondary/50 border border-border">
              <div className="flex items-start gap-3">
                <AlertCircle
                  className={cn(
                    "w-5 h-5 mt-0.5",
                    issue.severity === "error"
                      ? "text-red-400"
                      : issue.severity === "warn"
                        ? "text-amber-400"
                        : "text-blue-400",
                  )}
                />
                <div>
                  <h3 className="font-semibold text-foreground">{issue.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{issue.solution}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
          <div className="flex items-start gap-3">
            <ExternalLink className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground">Need more help?</h4>
              <p className="text-sm text-muted-foreground mt-1">
                Visit our community forum or open a support ticket for personalized assistance.
              </p>
              <Button variant="link" className="text-primary p-0 h-auto mt-2">
                Open Support Ticket
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    ),
  },
]

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState(docSections[0].id)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredSections = docSections.filter((section) =>
    section.title.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const currentSection = docSections.find((s) => s.id === activeSection)

  return (
    <div className="min-h-screen pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center glow-cyan-sm">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                <span className="text-gradient-cyan">Documentation</span>
              </h1>
            </div>
            <p className="text-muted-foreground mt-2 ml-13">Learn how to use FixWizard effectively</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Card className="bg-card border-border border-glow sticky top-24">
              <CardContent className="p-4">
                {/* Search */}
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search docs..."
                    className="pl-9 bg-input border-border focus:border-primary/50"
                  />
                </div>

                {/* Navigation */}
                <ScrollArea className="h-[400px]">
                  <div className="space-y-1">
                    {filteredSections.map((section) => (
                      <Button
                        key={section.id}
                        variant="ghost"
                        onClick={() => setActiveSection(section.id)}
                        className={cn(
                          "w-full justify-start gap-3 h-auto py-3",
                          activeSection === section.id
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                        )}
                      >
                        <section.icon className="w-4 h-4" />
                        <span className="flex-1 text-left">{section.title}</span>
                        {activeSection === section.id && <ChevronRight className="w-4 h-4" />}
                      </Button>
                    ))}
                  </div>
                </ScrollArea>

                {/* Quick Links */}
                <div className="mt-4 pt-4 border-t border-border">
                  <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                    Quick Links
                  </h4>
                  <div className="space-y-1">
                    {[
                      { label: "GitHub Repository", href: "#" },
                      { label: "Community Forum", href: "#" },
                      { label: "Release Notes", href: "#" },
                    ].map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors py-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Content */}
          <div className="lg:col-span-9">
            <Card className="bg-card border-border border-glow">
              <CardContent className="p-6 sm:p-8">
                <ScrollArea className="h-[calc(100vh-220px)]">
                  <div className="pr-4">{currentSection?.content}</div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

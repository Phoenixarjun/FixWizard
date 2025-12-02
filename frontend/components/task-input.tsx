"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, Sparkles } from "lucide-react"

interface TaskInputProps {
  onSubmit?: (task: string) => void
  isLoading?: boolean
  placeholder?: string
}

export function TaskInput({ onSubmit, isLoading = false, placeholder = "Describe your task..." }: TaskInputProps) {
  const [task, setTask] = useState("")

  const handleSubmit = () => {
    if (task.trim() && !isLoading) {
      onSubmit?.(task.trim())
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      handleSubmit()
    }
  }

  return (
    <div className="space-y-3">
      <Textarea
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="min-h-[120px] bg-input border-border focus:border-primary/50 focus:ring-primary/20 resize-none"
        disabled={isLoading}
      />
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          Press <kbd className="px-1.5 py-0.5 bg-secondary rounded text-xs">Ctrl</kbd> +{" "}
          <kbd className="px-1.5 py-0.5 bg-secondary rounded text-xs">Enter</kbd> to start
        </span>
        <Button
          onClick={handleSubmit}
          disabled={!task.trim() || isLoading}
          className="gradient-cyan text-background hover:opacity-90 glow-cyan-sm"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Processing
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Start FixWizard
            </>
          )}
        </Button>
      </div>
    </div>
  )
}

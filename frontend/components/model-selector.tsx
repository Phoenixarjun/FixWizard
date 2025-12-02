"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown, Cpu, Zap, Brain } from "lucide-react"
import { cn } from "@/lib/utils"

const modelCategories = [
  {
    label: "OpenAI",
    models: [
      { id: "gpt-4-turbo", name: "GPT-4 Turbo", icon: Zap },
      { id: "gpt-4o", name: "GPT-4o", icon: Zap },
      { id: "gpt-4o-mini", name: "GPT-4o Mini", icon: Cpu },
    ],
  },
  {
    label: "Anthropic",
    models: [
      { id: "claude-3-opus", name: "Claude 3 Opus", icon: Brain },
      { id: "claude-3-sonnet", name: "Claude 3 Sonnet", icon: Brain },
      { id: "claude-3-haiku", name: "Claude 3 Haiku", icon: Cpu },
    ],
  },
  {
    label: "Open Source",
    models: [
      { id: "deepseek-coder", name: "DeepSeek Coder", icon: Cpu },
      { id: "codellama-70b", name: "CodeLlama 70B", icon: Cpu },
    ],
  },
]

interface ModelSelectorProps {
  value?: string
  onSelect?: (modelId: string) => void
  className?: string
}

export function ModelSelector({ value, onSelect, className }: ModelSelectorProps) {
  const [selectedModel, setSelectedModel] = useState(value || "gpt-4-turbo")

  const currentModel = modelCategories.flatMap((c) => c.models).find((m) => m.id === selectedModel)

  const handleSelect = (modelId: string) => {
    setSelectedModel(modelId)
    onSelect?.(modelId)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className={cn("w-full justify-between border-border hover:border-primary/50 hover:bg-secondary", className)}
        >
          <div className="flex items-center gap-2">
            {currentModel && <currentModel.icon className="w-4 h-4 text-primary" />}
            <span>{currentModel?.name || "Select Model"}</span>
          </div>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56 bg-card border-border">
        {modelCategories.map((category, index) => (
          <div key={category.label}>
            {index > 0 && <DropdownMenuSeparator className="bg-border" />}
            <DropdownMenuLabel className="text-muted-foreground text-xs">{category.label}</DropdownMenuLabel>
            {category.models.map((model) => (
              <DropdownMenuItem
                key={model.id}
                onClick={() => handleSelect(model.id)}
                className={cn(
                  "cursor-pointer flex items-center gap-2",
                  selectedModel === model.id && "text-primary bg-primary/10",
                )}
              >
                <model.icon className="w-4 h-4" />
                {model.name}
              </DropdownMenuItem>
            ))}
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

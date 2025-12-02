"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, Menu, X } from "lucide-react"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/docs", label: "Documentation" },
  { href: "/dev", label: "Developer" },
]

const models = [
  { id: "gpt-4-turbo", name: "GPT-4 Turbo" },
  { id: "gpt-4o", name: "GPT-4o" },
  { id: "claude-3-opus", name: "Claude 3 Opus" },
  { id: "claude-3-sonnet", name: "Claude 3 Sonnet" },
  { id: "deepseek-coder", name: "DeepSeek Coder" },
]

export function Navbar() {
  const pathname = usePathname()
  const [selectedModel, setSelectedModel] = useState(models[0])
  const [isOnline, setIsOnline] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    // Check connection status
    const checkStatus = async () => {
      try {
        const response = await fetch("/fixwizard/state")
        setIsOnline(response.ok)
      } catch {
        setIsOnline(false)
      }
    }
    checkStatus()
    const interval = setInterval(checkStatus, 30000)
    return () => clearInterval(interval)
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg gradient-cyan flex items-center justify-center glow-cyan-sm group-hover:glow-cyan transition-all duration-300">
              <span className="text-background font-bold text-sm">FW</span>
            </div>
            <span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors glow-text-cyan">
              FixWizard
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  pathname === link.href
                    ? "bg-primary/10 text-primary glow-cyan-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* Model Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="hidden sm:flex items-center gap-2 border-border hover:border-primary/50 hover:bg-secondary bg-transparent"
                >
                  <span className="text-sm">{selectedModel.name}</span>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-card border-border">
                {models.map((model) => (
                  <DropdownMenuItem
                    key={model.id}
                    onClick={() => setSelectedModel(model)}
                    className={cn("cursor-pointer", selectedModel.id === model.id && "text-primary bg-primary/10")}
                  >
                    {model.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Status Indicator */}
            <Badge
              variant="outline"
              className={cn(
                "hidden sm:flex items-center gap-2 border",
                isOnline ? "border-emerald-500/50 text-emerald-400" : "border-amber-500/50 text-amber-400",
              )}
            >
              <span
                className={cn("w-2 h-2 rounded-full", isOnline ? "bg-emerald-400 animate-pulse" : "bg-amber-400")}
              />
              {isOnline ? "Online" : "Offline"}
            </Badge>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                  pathname === link.href
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between px-4 py-2">
                <span className="text-sm text-muted-foreground">Status</span>
                <Badge
                  variant="outline"
                  className={cn(
                    "flex items-center gap-2 border",
                    isOnline ? "border-emerald-500/50 text-emerald-400" : "border-amber-500/50 text-amber-400",
                  )}
                >
                  <span
                    className={cn("w-2 h-2 rounded-full", isOnline ? "bg-emerald-400 animate-pulse" : "bg-amber-400")}
                  />
                  {isOnline ? "Online" : "Offline"}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

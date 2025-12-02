import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, Play, Network, BrainCircuit, ShieldCheck, ArrowRight } from "lucide-react"

const features = [
  {
    icon: Network,
    title: "Deep Agent Orchestration",
    description:
      "Multiple specialized AI agents work in concert to analyze, plan, implement, and validate code changes with unprecedented precision.",
  },
  {
    icon: BrainCircuit,
    title: "Intelligent Planning",
    description:
      "Advanced reasoning capabilities break down complex tasks into actionable steps, ensuring systematic and reliable execution.",
  },
  {
    icon: ShieldCheck,
    title: "Automated Review & Fixing",
    description:
      "Comprehensive code review with automatic detection and remediation of bugs, security issues, and performance bottlenecks.",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm glow-cyan-sm">
              <Sparkles className="w-4 h-4" />
              Autonomous Deep Coding System
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-balance">
              <span className="text-foreground">FixWizard</span>
              <br />
              <span className="text-gradient-cyan glow-text-cyan">Control Center</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Multi-agent reasoning • Automated patching • Intelligent testing
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button asChild size="lg" className="gradient-cyan text-background hover:opacity-90 glow-cyan px-8">
                <Link href="/dashboard">
                  Open Dashboard
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-border hover:border-primary/50 hover:bg-secondary px-8 bg-transparent"
              >
                <Link href="/dev">
                  <Play className="w-4 h-4 mr-2" />
                  Run Self-Test
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 bg-gradient-to-b from-transparent via-secondary/30 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Powered by <span className="text-gradient-cyan">Intelligence</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              FixWizard combines cutting-edge AI with sophisticated orchestration to deliver autonomous coding
              capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-card border-border border-glow hover:border-primary/40 transition-all duration-300 group"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:glow-cyan-sm transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "5", label: "Specialized Agents" },
              { value: "94%", label: "Success Rate" },
              { value: "<2s", label: "Avg Response" },
              { value: "24/7", label: "Availability" },
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-secondary/30 border border-border">
                <div className="text-3xl sm:text-4xl font-bold text-gradient-cyan mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

import { DeveloperDashboard } from "@/components/developer-dashboard"
import { Wrench } from "lucide-react"

export default function DevPage() {
  return (
    <div className="min-h-screen pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center glow-cyan-sm">
                <Wrench className="w-5 h-5 text-primary" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                Developer <span className="text-gradient-cyan">Tools</span>
              </h1>
            </div>
            <p className="text-muted-foreground mt-2 ml-13">Agent playground, system logs, snapshots, and benchmarks</p>
          </div>
        </div>

        {/* Developer Dashboard */}
        <DeveloperDashboard />
      </div>
    </div>
  )
}

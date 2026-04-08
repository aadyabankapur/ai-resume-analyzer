"use client"

import { Upload, BarChart3, Building2, Lightbulb, Download, FileSearch } from "lucide-react"
import { cn } from "@/lib/utils"

interface AppSidebarProps {
  activeSection: string
  onSectionChange: (section: string) => void
  hasAnalysis: boolean
}

const navItems = [
  { id: "upload", label: "Upload Resume", icon: Upload, requiresAnalysis: false },
  { id: "analysis", label: "Analysis", icon: BarChart3, requiresAnalysis: true },
  { id: "company-match", label: "Company Match", icon: Building2, requiresAnalysis: true },
  { id: "suggestions", label: "Suggestions", icon: Lightbulb, requiresAnalysis: true },
  { id: "export", label: "Export", icon: Download, requiresAnalysis: true },
]

export function AppSidebar({ activeSection, onSectionChange, hasAnalysis }: AppSidebarProps) {
  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-border bg-card/50 min-h-screen">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <FileSearch className="w-5 h-5 text-primary" />
          </div>
          <span className="text-xl font-bold text-foreground">ResumeAI</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isDisabled = item.requiresAnalysis && !hasAnalysis
            const isActive = activeSection === item.id

            return (
              <li key={item.id}>
                <button
                  onClick={() => !isDisabled && onSectionChange(item.id)}
                  disabled={isDisabled}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : isDisabled
                        ? "text-muted-foreground/50 cursor-not-allowed"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                  {isDisabled && (
                    <span className="ml-auto text-xs opacity-50">Locked</span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          Powered by AI
        </p>
      </div>
    </aside>
  )
}

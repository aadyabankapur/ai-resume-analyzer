"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface ScoreDashboardProps {
  overallScore: number
  atsScore: number
  skillsScore: number
  experienceScore: number
  companyMatchScore: number
}

function CircularScore({ score, size = "lg" }: { score: number; size?: "sm" | "lg" }) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-primary"
    if (score >= 60) return "text-chart-3"
    if (score >= 40) return "text-chart-5"
    return "text-destructive"
  }

  const dimensions = size === "lg" ? { width: 160, radius: 70, stroke: 10 } : { width: 80, radius: 32, stroke: 6 }
  const circumference = 2 * Math.PI * dimensions.radius
  const strokeDashoffset = circumference - (score / 100) * circumference

  return (
    <div className={cn("relative", size === "lg" ? "w-40 h-40" : "w-20 h-20")}>
      <svg className="w-full h-full transform -rotate-90" viewBox={`0 0 ${dimensions.width} ${dimensions.width}`}>
        <circle
          cx={dimensions.width / 2}
          cy={dimensions.width / 2}
          r={dimensions.radius}
          stroke="currentColor"
          strokeWidth={dimensions.stroke}
          fill="none"
          className="text-muted"
        />
        <circle
          cx={dimensions.width / 2}
          cy={dimensions.width / 2}
          r={dimensions.radius}
          stroke="currentColor"
          strokeWidth={dimensions.stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className={cn("transition-all duration-1000 ease-out", getScoreColor(score))}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={cn("font-bold", getScoreColor(score), size === "lg" ? "text-4xl" : "text-xl")}>{score}</span>
        {size === "lg" && <span className="text-xs text-muted-foreground">/100</span>}
      </div>
    </div>
  )
}

function LinearScore({ label, score }: { label: string; score: number }) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-primary"
    if (score >= 60) return "bg-chart-3"
    if (score >= 40) return "bg-chart-5"
    return "bg-destructive"
  }

  const getTextColor = (score: number) => {
    if (score >= 80) return "text-primary"
    if (score >= 60) return "text-chart-3"
    if (score >= 40) return "text-chart-5"
    return "text-destructive"
  }

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className={cn("text-sm font-bold", getTextColor(score))}>{score}%</span>
      </div>
      <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-1000 ease-out", getScoreColor(score))}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  )
}

export function ScoreDashboard({
  overallScore,
  atsScore,
  skillsScore,
  experienceScore,
  companyMatchScore,
}: ScoreDashboardProps) {
  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent"
    if (score >= 60) return "Good"
    if (score >= 40) return "Fair"
    return "Needs Work"
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-primary"
    if (score >= 60) return "text-chart-3"
    if (score >= 40) return "text-chart-5"
    return "text-destructive"
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-foreground">Resume Score Dashboard</CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-start">
          {/* Main Score */}
          <div className="flex flex-col items-center">
            <CircularScore score={overallScore} size="lg" />
            <p className={cn("mt-3 font-semibold", getScoreColor(overallScore))}>{getScoreLabel(overallScore)}</p>
            <p className="text-xs text-muted-foreground">Overall Score</p>
          </div>

          {/* Individual Scores */}
          <div className="flex-1 w-full space-y-4">
            <LinearScore label="ATS Compatibility" score={atsScore} />
            <LinearScore label="Skills Match" score={skillsScore} />
            <LinearScore label="Experience Strength" score={experienceScore} />
            <LinearScore label="Company Match" score={companyMatchScore} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

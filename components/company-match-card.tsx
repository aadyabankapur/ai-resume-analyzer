"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Check, X, Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"

interface CompanyMatch {
  name: string
  matchScore: number
  requiredSkills: string[]
  missingSkills: string[]
  suggestions: string[]
}

interface CompanyMatchCardProps {
  companies: CompanyMatch[]
}

export function CompanyMatchCard({ companies }: CompanyMatchCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-primary bg-primary/10"
    if (score >= 60) return "text-chart-3 bg-chart-3/10"
    if (score >= 40) return "text-chart-5 bg-chart-5/10"
    return "text-destructive bg-destructive/10"
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Building2 className="w-5 h-5 text-primary" />
          Target Company Match Analysis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {companies.map((company) => (
          <div key={company.name} className="p-4 rounded-lg bg-secondary/50 border border-border">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-foreground text-lg">{company.name}</h4>
              <span className={cn("px-3 py-1 rounded-full text-sm font-bold", getScoreColor(company.matchScore))}>
                {company.matchScore}% Match
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Required Skills */}
              <div>
                <h5 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-primary" />
                  Required Skills
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {company.requiredSkills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing Skills */}
              <div>
                <h5 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
                  <X className="w-3.5 h-3.5 text-destructive" />
                  Missing Skills
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {company.missingSkills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 text-xs rounded-md bg-destructive/10 text-destructive font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Suggestions */}
            <div className="mt-4 pt-4 border-t border-border">
              <h5 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-chart-3" />
                Improvement Suggestions
              </h5>
              <ul className="space-y-1.5">
                {company.suggestions.map((suggestion, index) => (
                  <li key={index} className="text-sm text-foreground flex items-start gap-2">
                    <span className="text-chart-3 mt-1">•</span>
                    {suggestion}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

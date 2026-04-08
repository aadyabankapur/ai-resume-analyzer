"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, TrendingUp } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface SuggestedRole {
  title: string
  match: number
  skills: string[]
  reason?: string
}

interface SuggestedRolesCardProps {
  roles: SuggestedRole[]
}

export function SuggestedRolesCard({ roles }: SuggestedRolesCardProps) {
  const getMatchColor = (match: number) => {
    if (match >= 80) return "bg-primary/20 text-primary"
    if (match >= 60) return "bg-chart-3/20 text-chart-3"
    return "bg-chart-5/20 text-chart-5"
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-chart-2/10">
            <Briefcase className="w-4 h-4 text-chart-2" />
          </div>
          Best Fit Roles
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {roles.map((role, index) => (
          <div
            key={index}
            className="p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors border border-border/50"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <h4 className="font-medium text-foreground">{role.title}</h4>
              <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${getMatchColor(role.match)}`}>
                <TrendingUp className="w-3 h-3" />
                {role.match}% Match
              </div>
            </div>
            {role.reason && (
              <p className="text-sm text-muted-foreground mb-3">{role.reason}</p>
            )}
            <div className="flex flex-wrap gap-2">
              {role.skills.map((skill, skillIndex) => (
                <Badge
                  key={skillIndex}
                  variant="secondary"
                  className="bg-secondary/50 text-secondary-foreground border-0 text-xs"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

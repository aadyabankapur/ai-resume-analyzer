"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle } from "lucide-react"

interface WeaknessesCardProps {
  weaknesses: string[]
}

export function WeaknessesCard({ weaknesses }: WeaknessesCardProps) {
  return (
    <Card className="bg-card border-border h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-chart-5/10">
            <AlertTriangle className="w-4 h-4 text-chart-5" />
          </div>
          Areas to Improve
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {weaknesses.map((weakness, index) => (
          <div
            key={index}
            className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
          >
            <span className="text-chart-5 mt-0.5 shrink-0">⚠</span>
            <p className="text-sm text-foreground/90 leading-relaxed">{weakness}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Sparkles } from "lucide-react"

interface StrengthsCardProps {
  strengths: string[]
  keywords?: string[]
}

export function StrengthsCard({ strengths, keywords }: StrengthsCardProps) {
  return (
    <Card className="bg-card border-border h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-primary/10">
            <CheckCircle2 className="w-4 h-4 text-primary" />
          </div>
          Resume Strengths
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {strengths.map((strength, index) => (
          <div
            key={index}
            className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
          >
            <span className="text-primary mt-0.5 shrink-0">✓</span>
            <p className="text-sm text-foreground/90 leading-relaxed">{strength}</p>
          </div>
        ))}
        
        {keywords && keywords.length > 0 && (
          <div className="pt-4 border-t border-border">
            <h4 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-chart-3" />
              Keywords Matched
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary font-medium"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

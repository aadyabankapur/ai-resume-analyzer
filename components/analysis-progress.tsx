"use client"

import { Check, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface AnalysisProgressProps {
  currentStep: number
}

const steps = [
  { label: "Resume Parsing", description: "Extracting content from your resume" },
  { label: "Skills Detection", description: "Identifying your skills and expertise" },
  { label: "Company Matching", description: "Comparing with target company requirements" },
  { label: "Score Generation", description: "Calculating your final scores" },
]

export function AnalysisProgress({ currentStep }: AnalysisProgressProps) {
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="space-y-4">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep
          const isActive = index === currentStep
          const isPending = index > currentStep

          return (
            <div key={step.label} className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
                    isCompleted && "bg-primary text-primary-foreground",
                    isActive && "bg-primary/20 text-primary border-2 border-primary",
                    isPending && "bg-muted text-muted-foreground"
                  )}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4" />
                  ) : isActive ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <span className="text-sm font-medium">{index + 1}</span>
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "w-0.5 h-8 mt-1 transition-colors duration-300",
                      isCompleted ? "bg-primary" : "bg-muted"
                    )}
                  />
                )}
              </div>
              <div className="flex-1 pt-1">
                <p
                  className={cn(
                    "font-medium text-sm transition-colors",
                    isCompleted || isActive ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {step.label}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

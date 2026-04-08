"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wrench, Square, CheckSquare } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface ImprovementsCardProps {
  improvements: {
    category: string
    items: string[]
  }[]
}

export function ImprovementsCard({ improvements }: ImprovementsCardProps) {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set())

  const toggleItem = (item: string) => {
    const newChecked = new Set(checkedItems)
    if (newChecked.has(item)) {
      newChecked.delete(item)
    } else {
      newChecked.add(item)
    }
    setCheckedItems(newChecked)
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Wrench className="w-5 h-5 text-chart-3" />
          How to Improve Your Resume
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {improvements.map((section) => (
          <div key={section.category}>
            <h4 className="font-medium text-foreground mb-3">{section.category}</h4>
            <ul className="space-y-2">
              {section.items.map((item) => {
                const isChecked = checkedItems.has(item)
                return (
                  <li
                    key={item}
                    onClick={() => toggleItem(item)}
                    className={cn(
                      "flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-all",
                      isChecked
                        ? "bg-primary/10 border border-primary/20"
                        : "bg-secondary/50 border border-transparent hover:border-border"
                    )}
                  >
                    {isChecked ? (
                      <CheckSquare className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                    )}
                    <span
                      className={cn(
                        "text-sm transition-colors",
                        isChecked ? "text-muted-foreground line-through" : "text-foreground"
                      )}
                    >
                      {item}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

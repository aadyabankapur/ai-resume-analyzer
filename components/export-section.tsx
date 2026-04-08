"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Share2, FileText } from "lucide-react"

interface ExportSectionProps {
  onDownloadReport: () => void
  onDownloadSuggestions: () => void
  onShare: () => void
}

export function ExportSection({ onDownloadReport, onDownloadSuggestions, onShare }: ExportSectionProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Download className="w-5 h-5 text-primary" />
          Export & Share
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button onClick={onDownloadReport} variant="default" className="flex-1">
            <FileText className="w-4 h-4" />
            Download Full Report
          </Button>
          <Button onClick={onDownloadSuggestions} variant="secondary" className="flex-1">
            <Download className="w-4 h-4" />
            Download Suggestions
          </Button>
          <Button onClick={onShare} variant="outline" className="flex-1">
            <Share2 className="w-4 h-4" />
            Share Report
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

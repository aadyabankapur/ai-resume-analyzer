"use client"

import { useCallback } from "react"
import { Upload, FileText, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface ResumeUploadProps {
  file: File | null
  onFileSelect: (file: File | null) => void
  isAnalyzing: boolean
}

export function ResumeUpload({ file, onFileSelect, isAnalyzing }: ResumeUploadProps) {
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      const droppedFile = e.dataTransfer.files[0]
      if (
        droppedFile &&
        (droppedFile.type === "application/pdf" ||
          droppedFile.name.endsWith(".pdf") ||
          droppedFile.name.endsWith(".docx") ||
          droppedFile.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document")
      ) {
        onFileSelect(droppedFile)
      }
    },
    [onFileSelect]
  )

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
  }, [])

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFile = e.target.files?.[0]
      if (selectedFile) {
        onFileSelect(selectedFile)
      }
    },
    [onFileSelect]
  )

  const handleRemoveFile = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      onFileSelect(null)
    },
    [onFileSelect]
  )

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className={cn(
        "relative border-2 border-dashed rounded-xl p-8 transition-all duration-300 cursor-pointer group",
        file
          ? "border-primary bg-primary/5"
          : "border-border hover:border-primary/50 hover:bg-muted/30",
        isAnalyzing && "pointer-events-none opacity-60"
      )}
    >
      <input
        type="file"
        accept=".pdf,.docx"
        onChange={handleFileInput}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        disabled={isAnalyzing}
      />
      <div className="flex flex-col items-center justify-center gap-4 text-center">
        {file ? (
          <>
            <div className="p-4 rounded-full bg-primary/10 relative">
              <FileText className="w-8 h-8 text-primary" />
              <Button
                type="button"
                variant="destructive"
                size="icon"
                className="absolute -top-2 -right-2 w-6 h-6 rounded-full"
                onClick={handleRemoveFile}
                disabled={isAnalyzing}
              >
                <X className="w-3 h-3" />
              </Button>
            </div>
            <div>
              <p className="text-lg font-medium text-foreground">{file.name}</p>
              <p className="text-sm text-muted-foreground mt-1">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <p className="text-xs text-muted-foreground">Click or drag to replace</p>
          </>
        ) : (
          <>
            <div className="p-4 rounded-full bg-muted group-hover:bg-primary/10 transition-colors">
              <Upload className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <div>
              <p className="text-lg font-medium text-foreground">Drag & Drop Your Resume</p>
              <p className="text-sm text-muted-foreground mt-1">
                or click to browse files
              </p>
            </div>
            <p className="text-xs text-muted-foreground">PDF or DOCX files only (max 10MB)</p>
          </>
        )}
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { ResumeUpload } from "@/components/resume-upload"
import { ScoreDashboard } from "@/components/score-dashboard"
import { StrengthsCard } from "@/components/strengths-card"
import { WeaknessesCard } from "@/components/weaknesses-card"
import { SuggestedRolesCard } from "@/components/suggested-roles-card"
import { CompanyTagsInput } from "@/components/company-tags-input"
import { RoleSelector } from "@/components/role-selector"
import { AnalysisProgress } from "@/components/analysis-progress"
import { CompanyMatchCard } from "@/components/company-match-card"
import { ImprovementsCard } from "@/components/improvements-card"
import { ExportSection } from "@/components/export-section"
import { AppSidebar } from "@/components/app-sidebar"
import { Sparkles, Zap, FileSearch, Target, Menu, X, AlertCircle } from "lucide-react"

interface AnalysisResult {
  scores: {
    overall: number
    ats: number
    skills: number
    experience: number
    companyMatch: number
  }
  strengths: string[]
  keywords: string[]
  weaknesses: string[]
  suggestedRoles: {
    title: string
    match: number
    skills: string[]
    reason: string
  }[]
  companyMatches: {
    name: string
    matchScore: number
    requiredSkills: string[]
    missingSkills: string[]
    suggestions: string[]
  }[]
  improvements: {
    category: string
    items: string[]
  }[]
}

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null)
  const [targetRole, setTargetRole] = useState("")
  const [targetCompanies, setTargetCompanies] = useState<string[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisStep, setAnalysisStep] = useState(0)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [activeSection, setActiveSection] = useState("upload")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [analysisError, setAnalysisError] = useState<string | null>(null)

  const handleAnalyze = useCallback(async () => {
    if (!file) return

    setIsAnalyzing(true)
    setAnalysisResult(null)
    setAnalysisStep(0)
    setAnalysisError(null)

    // Start progress animation
    const progressInterval = setInterval(() => {
      setAnalysisStep((prev) => {
        if (prev < 3) return prev + 1
        return prev
      })
    }, 1500)

    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("targetRole", targetRole)
      formData.append("targetCompanies", JSON.stringify(targetCompanies))

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to analyze resume")
      }

      const result = await response.json()
      
      // Complete progress
      setAnalysisStep(4)
      await new Promise((resolve) => setTimeout(resolve, 500))
      
      setAnalysisResult(result)
      setActiveSection("analysis")
    } catch (error) {
      console.error("Analysis failed:", error)
      setAnalysisError(error instanceof Error ? error.message : "Failed to analyze resume. Please try again.")
    } finally {
      clearInterval(progressInterval)
      setIsAnalyzing(false)
    }
  }, [file, targetRole, targetCompanies])

  const handleReset = () => {
    setFile(null)
    setTargetRole("")
    setTargetCompanies([])
    setAnalysisResult(null)
    setAnalysisStep(0)
    setActiveSection("upload")
    setAnalysisError(null)
  }

  const handleExport = (type: string) => {
    alert(`Downloading ${type}... (Demo)`)
  }

  // Close mobile menu when section changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [activeSection])

  const renderContent = () => {
    if (isAnalyzing) {
      return (
        <div className="flex flex-col items-center justify-center py-16">
          <h2 className="text-2xl font-bold text-foreground mb-8">Analyzing Your Resume</h2>
          <AnalysisProgress currentStep={analysisStep} />
        </div>
      )
    }

    if (analysisError) {
      return (
        <div className="flex flex-col items-center justify-center py-16 max-w-md mx-auto text-center">
          <div className="p-4 rounded-full bg-destructive/10 mb-6">
            <AlertCircle className="w-10 h-10 text-destructive" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Analysis Failed</h2>
          <p className="text-muted-foreground mb-8">{analysisError}</p>
          <Button onClick={handleReset} variant="outline">
            Try Again
          </Button>
        </div>
      )
    }

    if (analysisResult) {
      switch (activeSection) {
        case "analysis":
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-foreground">Analysis Results</h2>
                <Button variant="outline" size="sm" onClick={handleReset}>
                  New Analysis
                </Button>
              </div>
              <ScoreDashboard
                overallScore={analysisResult.scores.overall}
                atsScore={analysisResult.scores.ats}
                skillsScore={analysisResult.scores.skills}
                experienceScore={analysisResult.scores.experience}
                companyMatchScore={analysisResult.scores.companyMatch}
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <StrengthsCard strengths={analysisResult.strengths} keywords={analysisResult.keywords} />
                <WeaknessesCard weaknesses={analysisResult.weaknesses} />
              </div>
              <SuggestedRolesCard roles={analysisResult.suggestedRoles} />
            </div>
          )

        case "company-match":
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">Company Match Analysis</h2>
              {analysisResult.companyMatches.length > 0 ? (
                <CompanyMatchCard companies={analysisResult.companyMatches} />
              ) : (
                <div className="text-center py-16 text-muted-foreground">
                  <p>No target companies were specified.</p>
                  <p className="text-sm mt-2">Start a new analysis with target companies to see match results.</p>
                </div>
              )}
            </div>
          )

        case "suggestions":
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">Improvement Suggestions</h2>
              <ImprovementsCard improvements={analysisResult.improvements} />
            </div>
          )

        case "export":
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">Export Report</h2>
              <ExportSection
                onDownloadReport={() => handleExport("Full Report")}
                onDownloadSuggestions={() => handleExport("Improvement Suggestions")}
                onShare={() => handleExport("Shareable Link")}
              />
            </div>
          )

        default:
          setActiveSection("analysis")
          return null
      }
    }

    // Upload section (default)
    return (
      <div className="max-w-3xl mx-auto">
        {/* Hero */}
        <section className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            AI-Powered Resume Analysis
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance leading-tight">
            AI Resume Analyzer & Company Match
          </h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Analyze your resume, match with target companies, and improve your chances of landing your dream job.
          </p>
        </section>

        {/* Upload Form */}
        <div className="space-y-6">
          <ResumeUpload file={file} onFileSelect={setFile} isAnalyzing={isAnalyzing} />

          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="targetRole" className="text-foreground">Target Role</Label>
              <RoleSelector
                value={targetRole}
                onChange={setTargetRole}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-foreground">Target Companies</Label>
              <CompanyTagsInput
                companies={targetCompanies}
                onCompaniesChange={setTargetCompanies}
              />
            </div>
          </div>

          <div className="flex justify-center pt-4">
            <Button
              onClick={handleAnalyze}
              disabled={!file || isAnalyzing}
              size="lg"
              className="text-base px-10 py-6"
            >
              <Zap className="w-5 h-5" />
              Analyze Resume
            </Button>
          </div>
        </div>

        {/* Features */}
        <section className="mt-20">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-3">Powered by Advanced AI</h2>
            <p className="text-muted-foreground">Our intelligent system analyzes every aspect of your resume.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors">
              <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">ATS Optimization</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Ensure your resume passes Applicant Tracking Systems with keyword analysis.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors">
              <div className="p-3 rounded-lg bg-chart-3/10 w-fit mb-4">
                <FileSearch className="w-6 h-6 text-chart-3" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Company Matching</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Compare your skills against requirements from your target companies.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors">
              <div className="p-3 rounded-lg bg-chart-2/10 w-fit mb-4">
                <Sparkles className="w-6 h-6 text-chart-2" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Smart Suggestions</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Get actionable improvements to boost your resume score.
              </p>
            </div>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar - Desktop */}
      <AppSidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        hasAnalysis={!!analysisResult}
      />

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-primary/10">
              <FileSearch className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xl font-bold text-foreground">ResumeAI</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="p-4 border-t border-border bg-card">
            <ul className="space-y-1">
              {[
                { id: "upload", label: "Upload", disabled: false },
                { id: "analysis", label: "Analysis", disabled: !analysisResult },
                { id: "company-match", label: "Company Match", disabled: !analysisResult },
                { id: "suggestions", label: "Suggestions", disabled: !analysisResult },
                { id: "export", label: "Export", disabled: !analysisResult },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => !item.disabled && setActiveSection(item.id)}
                    disabled={item.disabled}
                    className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      activeSection === item.id
                        ? "bg-primary text-primary-foreground"
                        : item.disabled
                          ? "text-muted-foreground/50"
                          : "text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      {/* Main Content */}
      <main className="flex-1 lg:p-8 p-4 pt-20 lg:pt-8 overflow-auto">
        <div className="max-w-5xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  )
}

"use client"

import { useState, useCallback } from "react"
import { X, Plus, Building2, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const SUGGESTED_COMPANIES = [
  { name: "Google", category: "Tech Giant" },
  { name: "Microsoft", category: "Tech Giant" },
  { name: "Amazon", category: "Tech Giant" },
  { name: "Apple", category: "Tech Giant" },
  { name: "Meta", category: "Tech Giant" },
  { name: "Netflix", category: "Entertainment" },
  { name: "Uber", category: "Tech" },
  { name: "Airbnb", category: "Tech" },
  { name: "Stripe", category: "Fintech" },
  { name: "Shopify", category: "E-commerce" },
  { name: "Salesforce", category: "Enterprise" },
  { name: "Adobe", category: "Creative" },
  { name: "Spotify", category: "Entertainment" },
  { name: "Twitter/X", category: "Social" },
  { name: "LinkedIn", category: "Professional" },
  { name: "Nvidia", category: "Tech" },
  { name: "Tesla", category: "Tech" },
  { name: "PayPal", category: "Fintech" },
  { name: "Dropbox", category: "Tech" },
  { name: "Slack", category: "Tech" },
]

interface CompanyTagsInputProps {
  companies: string[]
  onCompaniesChange: (companies: string[]) => void
  disabled?: boolean
}

export function CompanyTagsInput({ companies, onCompaniesChange, disabled }: CompanyTagsInputProps) {
  const [inputValue, setInputValue] = useState("")

  const addCompany = useCallback((companyName: string) => {
    const trimmedValue = companyName.trim()
    if (trimmedValue && !companies.includes(trimmedValue)) {
      const newCompanies = [...companies, trimmedValue]
      onCompaniesChange(newCompanies)
    }
    setInputValue("")
  }, [companies, onCompaniesChange])

  const removeCompany = useCallback(
    (company: string) => {
      onCompaniesChange(companies.filter((c) => c !== company))
    },
    [companies, onCompaniesChange]
  )

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addCompany(inputValue)
    }
  }

  const availableSuggestions = SUGGESTED_COMPANIES.filter(
    (company) => !companies.includes(company.name)
  )

  // Filter suggestions based on input
  const filteredSuggestions = inputValue.trim()
    ? availableSuggestions.filter((company) =>
        company.name.toLowerCase().includes(inputValue.toLowerCase())
      )
    : availableSuggestions

  return (
    <div className="space-y-4">
      {/* Selected companies */}
      {companies.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground font-medium">Selected Companies ({companies.length})</p>
          <div className="flex flex-wrap gap-2">
            {companies.map((company) => (
              <span
                key={company}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/15 text-primary text-sm font-medium border border-primary/30"
              >
                <Building2 className="w-3.5 h-3.5" />
                {company}
                <button
                  type="button"
                  onClick={() => removeCompany(company)}
                  disabled={disabled}
                  className="hover:bg-primary/20 rounded-full p-0.5 transition-colors ml-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Add custom company input */}
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground font-medium">Add Company</p>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Type company name or search..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={disabled}
              className="pl-9 bg-secondary border-border"
            />
          </div>
          <Button
            type="button"
            variant="default"
            onClick={() => addCompany(inputValue)}
            disabled={disabled || !inputValue.trim()}
            className="shrink-0"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            Add
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Press Enter or click Add to include any company
        </p>
      </div>

      {/* Suggested companies */}
      {filteredSuggestions.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground font-medium">
            {inputValue.trim() ? "Matching Companies" : "Popular Companies"} — Click to add
          </p>
          <div className="flex flex-wrap gap-2">
            {filteredSuggestions.slice(0, 12).map((company) => (
              <button
                key={company.name}
                type="button"
                onClick={() => addCompany(company.name)}
                disabled={disabled}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary border border-border text-foreground/80 text-sm font-medium hover:bg-primary/10 hover:border-primary/40 hover:text-primary transition-colors disabled:opacity-50"
              >
                <Plus className="w-3 h-3" />
                {company.name}
                <span className="text-xs text-muted-foreground ml-1">({company.category})</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Show option to add custom company when no matches */}
      {inputValue.trim() && filteredSuggestions.length === 0 && (
        <div className="p-3 rounded-lg bg-secondary/50 border border-border">
          <p className="text-sm text-muted-foreground">
            No matching company found. Click <strong className="text-foreground">Add</strong> or press <strong className="text-foreground">Enter</strong> to add <span className="text-primary font-medium">&quot;{inputValue}&quot;</span> as a custom company.
          </p>
        </div>
      )}
    </div>
  )
}

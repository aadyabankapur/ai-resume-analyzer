"use client"

import { useState } from "react"
import { ChevronDown, Briefcase, Check } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const SUGGESTED_ROLES = [
  { title: "Software Engineer", category: "Engineering" },
  { title: "Senior Software Engineer", category: "Engineering" },
  { title: "Full Stack Developer", category: "Engineering" },
  { title: "Frontend Developer", category: "Engineering" },
  { title: "Backend Developer", category: "Engineering" },
  { title: "DevOps Engineer", category: "Engineering" },
  { title: "Data Scientist", category: "Data" },
  { title: "Data Engineer", category: "Data" },
  { title: "Machine Learning Engineer", category: "AI/ML" },
  { title: "AI Engineer", category: "AI/ML" },
  { title: "Product Manager", category: "Product" },
  { title: "Product Designer", category: "Design" },
  { title: "UX Designer", category: "Design" },
  { title: "UI/UX Designer", category: "Design" },
  { title: "Engineering Manager", category: "Management" },
  { title: "Technical Lead", category: "Management" },
  { title: "Cloud Architect", category: "Architecture" },
  { title: "Solutions Architect", category: "Architecture" },
  { title: "QA Engineer", category: "Quality" },
  { title: "Security Engineer", category: "Security" },
]

interface RoleSelectorProps {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}

export function RoleSelector({ value, onChange, disabled }: RoleSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchValue, setSearchValue] = useState("")

  const filteredRoles = SUGGESTED_ROLES.filter((role) =>
    role.title.toLowerCase().includes(searchValue.toLowerCase())
  )

  const handleSelect = (role: string) => {
    onChange(role)
    setIsOpen(false)
    setSearchValue("")
  }

  const handleCustomInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    setSearchValue(newValue)
    onChange(newValue)
  }

  return (
    <div className="relative">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Select or type a role..."
            value={value || searchValue}
            onChange={handleCustomInput}
            onFocus={() => setIsOpen(true)}
            disabled={disabled}
            className="pl-10 pr-10 bg-secondary border-border"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
            onClick={() => setIsOpen(!isOpen)}
            disabled={disabled}
          >
            <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
          </Button>
        </div>
      </div>

      {/* Dropdown */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute z-50 mt-2 w-full max-h-64 overflow-auto rounded-lg bg-card border border-border shadow-lg">
            <div className="p-2">
              {filteredRoles.length > 0 ? (
                <div className="space-y-1">
                  {filteredRoles.map((role) => (
                    <button
                      key={role.title}
                      type="button"
                      onClick={() => handleSelect(role.title)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors ${
                        value === role.title
                          ? "bg-primary/10 text-primary"
                          : "text-foreground hover:bg-secondary"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{role.title}</span>
                        <span className="text-xs text-muted-foreground px-1.5 py-0.5 rounded bg-muted">
                          {role.category}
                        </span>
                      </div>
                      {value === role.title && <Check className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="px-3 py-6 text-center text-sm text-muted-foreground">
                  No matching roles. Your custom role will be used.
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Quick select chips */}
      {!isOpen && !value && (
        <div className="mt-3 space-y-2">
          <p className="text-xs text-muted-foreground font-medium">Popular Roles</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_ROLES.slice(0, 6).map((role) => (
              <button
                key={role.title}
                type="button"
                onClick={() => handleSelect(role.title)}
                disabled={disabled}
                className="px-3 py-1.5 rounded-full bg-secondary border border-border text-foreground/80 text-sm font-medium hover:bg-secondary/80 hover:border-primary/30 transition-colors disabled:opacity-50"
              >
                {role.title}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

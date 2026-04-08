"use client"

import { useState } from "react"
import { Github, Linkedin, Globe, Plus, X, Link } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface ProfileLink {
  type: "github" | "linkedin" | "portfolio" | "other"
  url: string
}

interface ProfileLinksInputProps {
  links: ProfileLink[]
  onLinksChange: (links: ProfileLink[]) => void
  disabled?: boolean
}

const LINK_TYPES = [
  { type: "github" as const, label: "GitHub", icon: Github, placeholder: "https://github.com/username" },
  { type: "linkedin" as const, label: "LinkedIn", icon: Linkedin, placeholder: "https://linkedin.com/in/username" },
  { type: "portfolio" as const, label: "Portfolio", icon: Globe, placeholder: "https://yourportfolio.com" },
  { type: "other" as const, label: "Other", icon: Link, placeholder: "https://..." },
]

export function ProfileLinksInput({ links, onLinksChange, disabled }: ProfileLinksInputProps) {
  const [inputValues, setInputValues] = useState<Record<string, string>>({
    github: "",
    linkedin: "",
    portfolio: "",
    other: "",
  })

  const addLink = (type: ProfileLink["type"]) => {
    const url = inputValues[type].trim()
    if (!url) return

    // Check if link of this type already exists
    const existingIndex = links.findIndex((l) => l.type === type)
    if (existingIndex !== -1) {
      // Update existing
      const newLinks = [...links]
      newLinks[existingIndex] = { type, url }
      onLinksChange(newLinks)
    } else {
      // Add new
      onLinksChange([...links, { type, url }])
    }

    setInputValues((prev) => ({ ...prev, [type]: "" }))
  }

  const removeLink = (type: ProfileLink["type"]) => {
    onLinksChange(links.filter((l) => l.type !== type))
  }

  const getLink = (type: ProfileLink["type"]) => {
    return links.find((l) => l.type === type)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, type: ProfileLink["type"]) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addLink(type)
    }
  }

  return (
    <div className="space-y-4">
      {/* Added links display */}
      {links.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground font-medium">Added Links ({links.length})</p>
          <div className="flex flex-wrap gap-2">
            {links.map((link) => {
              const linkType = LINK_TYPES.find((t) => t.type === link.type)
              const Icon = linkType?.icon || Link
              return (
                <div
                  key={link.type}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 border border-primary/20 text-sm"
                >
                  <Icon className="w-4 h-4 text-primary" />
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors max-w-[200px] truncate"
                  >
                    {link.url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]}
                  </a>
                  <button
                    type="button"
                    onClick={() => removeLink(link.type)}
                    disabled={disabled}
                    className="hover:bg-primary/20 rounded-full p-0.5 transition-colors ml-1"
                  >
                    <X className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground" />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Quick add buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {LINK_TYPES.filter((linkType) => !getLink(linkType.type)).map((linkType) => {
          const Icon = linkType.icon
          return (
            <div key={linkType.type} className="flex gap-2">
              <div className="relative flex-1">
                <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="url"
                  placeholder={linkType.placeholder}
                  value={inputValues[linkType.type]}
                  onChange={(e) =>
                    setInputValues((prev) => ({ ...prev, [linkType.type]: e.target.value }))
                  }
                  onKeyDown={(e) => handleKeyDown(e, linkType.type)}
                  disabled={disabled}
                  className="pl-9 bg-secondary border-border text-sm"
                />
              </div>
              <Button
                type="button"
                variant="secondary"
                size="icon"
                onClick={() => addLink(linkType.type)}
                disabled={disabled || !inputValues[linkType.type].trim()}
                className="shrink-0"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          )
        })}
      </div>

      <p className="text-xs text-muted-foreground">
        Adding profile links helps the AI provide better suggestions for showcasing your work
      </p>
    </div>
  )
}

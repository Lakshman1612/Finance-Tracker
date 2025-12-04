"use client"

import Link from "next/link"
import { User } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import { Button } from "@/components/ui/button"

export function DesktopHeader() {
  return (
    <header className="hidden md:flex fixed top-0 left-0 right-0 bg-card border-b border-border z-40 h-14 items-center justify-between px-6">
      <h1 className="text-lg font-bold text-primary">RupeeTrac</h1>

      {/* Right side controls */}
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <Link href="/settings">
          <Button variant="ghost" size="icon" className="rounded-lg hover:bg-muted transition-smooth">
            <User className="w-5 h-5 text-foreground" />
          </Button>
        </Link>
      </div>
    </header>
  )
}

"use client"

import Link from "next/link"
import { User } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import { Button } from "@/components/ui/button"

export function MobileHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-card border-b border-border z-40 animate-slideDown md:hidden">
      <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3">
        {/* Logo */}
        <h1 className="text-base sm:text-lg font-bold text-primary">RupeeTrac</h1>

        {/* Theme Toggle and Profile Icon */}
        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <Link href="/settings">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-lg hover:bg-muted transition-smooth w-8 h-8 sm:w-9 sm:h-9"
            >
              <User className="w-4 h-4 sm:w-5 sm:h-5 text-foreground" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}

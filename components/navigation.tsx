"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, History, BarChart3, Settings, Menu } from "lucide-react"

export function Navigation() {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = useState(true)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const sidebar = document.querySelector("[data-sidebar]")
      const toggleBtn = document.querySelector("[data-sidebar-toggle]")
      if (sidebar && toggleBtn && !sidebar.contains(e.target as Node) && !toggleBtn.contains(e.target as Node)) {
        setIsCollapsed(true)
      }
    }

    if (!isCollapsed) {
      document.addEventListener("click", handleClickOutside)
    }

    return () => {
      document.removeEventListener("click", handleClickOutside)
    }
  }, [isCollapsed])

  const isActive = (path: string) => pathname === path

  const navItems = [
    { href: "/", icon: Home, label: "Dashboard" },
    { href: "/transactions", icon: History, label: "Transactions" },
    { href: "/insights", icon: BarChart3, label: "Insights" },
    { href: "/settings", icon: Settings, label: "Settings" },
  ]

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border md:hidden z-50 animate-slideUp">
        <div className="flex overflow-x-auto">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center justify-center gap-1 px-4 py-3 transition-smooth ${
                isActive(item.href)
                  ? "text-accent border-b-2 border-accent"
                  : "text-muted-foreground hover:text-foreground border-b-2 border-transparent"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Desktop Sidebar */}
      <nav
        data-sidebar
        className={`hidden md:flex flex-col bg-card border-r border-border transition-smooth ${
          isCollapsed ? "w-20" : "w-64"
        } h-screen fixed left-0 top-14 z-40`}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <button
            data-sidebar-toggle
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="flex items-center gap-2 p-1 hover:bg-muted rounded-md transition-smooth text-foreground min-w-fit"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-5 h-5 flex-shrink-0" />
            {!isCollapsed && <span className="text-xs font-semibold">Menu</span>}
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 flex flex-col gap-2 p-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth ${
                isActive(item.href) ? "bg-accent text-accent-foreground" : "text-foreground hover:bg-muted"
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
            </Link>
          ))}
        </div>
      </nav>

      <div className="hidden md:block" style={{ width: isCollapsed ? "80px" : "256px", marginTop: "56px" }} />
    </>
  )
}

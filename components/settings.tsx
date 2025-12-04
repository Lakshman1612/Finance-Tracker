"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Check } from "lucide-react"
import { UserProfile } from "./user-profile"

export function Settings() {
  const [monthlyBudget, setMonthlyBudget] = useState("0")
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("rupeetrac_monthly_budget")
    if (stored) {
      setMonthlyBudget(stored)
    }
  }, [])

  const handleSaveBudget = () => {
    localStorage.setItem("rupeetrac_monthly_budget", monthlyBudget)
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 2000)
  }

  const handleClearAllData = () => {
    if (window.confirm("Are you sure you want to delete all transactions? This cannot be undone.")) {
      localStorage.removeItem("rupeetrac_transactions")
      window.location.reload()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 dark:from-background dark:to-muted/10">
      <div className="max-w-4xl mx-auto p-2 sm:p-4 md:p-6">
        {/* Header */}
        <div className="mb-6 sm:mb-8 animate-slideUp">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2">Settings</h1>
          <p className="text-xs sm:text-sm text-muted-foreground">Manage your account preferences</p>
        </div>

        <UserProfile />

        {/* Budget Settings */}
        <Card className="border-border shadow-sm mb-4 sm:mb-6 animate-slideUp">
          <CardHeader className="pb-0 p-3 sm:p-4 md:p-6">
            <CardTitle className="text-foreground text-lg sm:text-xl">Monthly Budget</CardTitle>
            <p className="text-xs sm:text-sm text-muted-foreground mt-2">
              Set your monthly budget limit to help track your spending goals.
            </p>
          </CardHeader>
          <CardContent className="p-3 sm:p-4 md:p-6 pt-3">
            <div className="space-y-2">
              <Label htmlFor="budget" className="text-xs sm:text-sm text-foreground">
                Monthly Budget (₹)
              </Label>
              <div className="flex gap-2">
                <div className="flex items-center flex-1">
                  <span className="text-xl sm:text-2xl mr-2 text-primary">₹</span>
                  <Input
                    id="budget"
                    type="number"
                    placeholder="Enter your monthly budget"
                    value={monthlyBudget}
                    onChange={(e) => {
                      setMonthlyBudget(e.target.value)
                      setIsSaved(false)
                    }}
                    className="text-sm sm:text-lg border-border focus:border-primary"
                  />
                </div>
                <Button
                  onClick={handleSaveBudget}
                  className="bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth text-xs sm:text-sm"
                >
                  {isSaved ? <Check className="w-3 h-3 sm:w-4 sm:h-4" /> : "Save"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* App Information */}
        <Card className="border-border shadow-sm mb-4 sm:mb-6 animate-slideUp">
          <CardHeader className="pb-0 p-3 sm:p-4 md:p-6">
            <CardTitle className="text-foreground text-lg sm:text-xl">About RupeeTrac</CardTitle>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-2">
              RupeeTrac is a personal finance tracker designed to help you manage your money efficiently. Track your
              income and expenses in real-time, categorize your spending, and gain valuable insights into your financial
              habits. Built with privacy in mind, all your data is stored locally on your device—no information is ever
              sent to external servers. Take control of your finances today and build better spending habits with
              RupeeTrac.
            </p>
          </CardHeader>
          <CardContent className="p-3 sm:p-4 md:p-6 pt-3 space-y-3">
            <div>
              <p className="text-xs sm:text-sm font-medium text-foreground mb-1">Version</p>
              <p className="text-xs sm:text-sm text-muted-foreground">1.0.0</p>
            </div>
            <div>
              <p className="text-xs sm:text-sm font-medium text-foreground mb-1">Currency</p>
              <p className="text-xs sm:text-sm text-muted-foreground">Indian Rupees (₹)</p>
            </div>
            <div>
              <p className="text-xs sm:text-sm font-medium text-foreground mb-1">Data Storage</p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                All your transactions are stored locally on your device. No data is sent to any server.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

interface OnboardingProps {
  onComplete: () => void
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0)
  const [monthlyBudget, setMonthlyBudget] = useState("")

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1)
    } else {
      if (monthlyBudget) {
        localStorage.setItem("rupeetrac_monthly_budget", monthlyBudget)
      }
      localStorage.setItem("rupeetrac_onboarded", "true")
      onComplete()
    }
  }

  const handleSkip = () => {
    localStorage.setItem("rupeetrac_onboarded", "true")
    onComplete()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E7F6F2] via-white to-[#E7F6F2] flex items-center justify-center p-4 [color-scheme:light]">
      <Card className="w-full max-w-md border-0 shadow-xl bg-white">
        <div className="p-8">
          {step === 0 && (
            <div className="space-y-6 text-center">
              <div className="text-6xl mb-4">💰</div>
              <h1 className="text-3xl font-bold text-[#0F4C5C]">Welcome to RupeeTrac</h1>
              <p className="text-[#6B7280]">
                Your personal finance tracker for managing income and expenses in Indian Rupees.
              </p>
              <div className="space-y-3 text-left">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#2E8B57] mt-1 flex-shrink-0" />
                  <p className="text-[#2C3333]">Track daily income and expenses</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#2E8B57] mt-1 flex-shrink-0" />
                  <p className="text-[#2C3333]">Categorize your transactions</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#2E8B57] mt-1 flex-shrink-0" />
                  <p className="text-[#2C3333]">Visualize your spending patterns</p>
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-5xl mb-4">🎯</div>
                <h2 className="text-2xl font-bold text-[#0F4C5C]">Set Your Monthly Budget</h2>
                <p className="text-[#6B7280] mt-2">
                  Define a budget to help you stay on track with your spending goals.
                </p>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-[#2C3333]">Monthly Budget (₹)</label>
                <div className="flex items-center">
                  <span className="text-2xl mr-2 text-[#0F4C5C]">₹</span>
                  <Input
                    type="number"
                    placeholder="Enter your monthly budget"
                    value={monthlyBudget}
                    onChange={(e) => setMonthlyBudget(e.target.value)}
                    className="text-lg border-[#E5E7EB] focus:border-[#0F4C5C] bg-white text-[#2C3333]"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 text-center">
              <div className="text-5xl mb-4">✨</div>
              <h2 className="text-2xl font-bold text-[#0F4C5C]">All Set!</h2>
              <p className="text-[#6B7280]">
                You're ready to start tracking your finances. Tap the button below to get started.
              </p>
              <div className="bg-[#E7F6F2] p-4 rounded-lg">
                <p className="text-sm text-[#0F4C5C]">
                  Pro tip: Use the floating action button to quickly add transactions anywhere in the app.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-8">
            <Button
              variant="outline"
              onClick={handleSkip}
              className="flex-1 border-[#E5E7EB] text-[#6B7280] bg-white hover:bg-[#F3F4F6]"
            >
              {step === 2 ? "Done" : "Skip"}
            </Button>
            <Button onClick={handleNext} className="flex-1 bg-[#FB8B24] text-white hover:bg-[#E67E0F]">
              {step === 2 ? "Get Started" : "Next"}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

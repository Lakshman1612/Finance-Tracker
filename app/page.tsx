"use client"

import { useEffect, useState } from "react"
import { Dashboard } from "@/components/dashboard"
import { Onboarding } from "@/components/onboarding"

export default function Home() {
  const [isOnboarded, setIsOnboarded] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const onboarded = localStorage.getItem("rupeetrac_onboarded")
    setIsOnboarded(!!onboarded)
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#E7F6F2] to-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">💰</div>
          <p className="text-[#0F4C5C] font-semibold">Loading RupeeTrac...</p>
        </div>
      </div>
    )
  }

  return isOnboarded ? <Dashboard /> : <Onboarding onComplete={() => setIsOnboarded(true)} />
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { User, Mail, Calendar } from "lucide-react"

export function UserProfile() {
  const [userName, setUserName] = useState("Finance Tracker User")
  const [joinDate, setJoinDate] = useState<string>("")

  useEffect(() => {
    const stored = localStorage.getItem("rupeetrac_join_date")
    if (!stored) {
      const today = new Date().toISOString().split("T")[0]
      localStorage.setItem("rupeetrac_join_date", today)
      setJoinDate(today)
    } else {
      setJoinDate(stored)
    }

    const storedName = localStorage.getItem("rupeetrac_user_name")
    if (storedName) {
      setUserName(storedName)
    }
  }, [])

  const formatJoinDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <Card className="border-border shadow-sm mb-6 animate-slideUp">
      <CardHeader>
        <CardTitle className="text-foreground flex items-center gap-2">
          <User className="w-5 h-5 text-primary" />
          User Profile
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-bold">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Username</p>
            <p className="text-lg font-semibold text-foreground">{userName}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border">
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase">Currency</p>
              <p className="text-foreground font-medium">Indian Rupees (₹)</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase">Member Since</p>
              <p className="text-foreground font-medium">{joinDate && formatJoinDate(joinDate)}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

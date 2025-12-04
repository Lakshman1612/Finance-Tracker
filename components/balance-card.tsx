import type React from "react"
import { Card, CardContent } from "@/components/ui/card"

interface BalanceCardProps {
  title: string
  amount: string
  icon: React.ReactNode
  variant?: "income" | "expense" | "balance"
}

export function BalanceCard({ title, amount, icon, variant = "balance" }: BalanceCardProps) {
  const variants = {
    income: "bg-muted border-success/30",
    expense: "bg-muted border-semantic-negative/30",
    balance: "bg-muted border-primary/30",
  }

  const titleColorVariants = {
    income: "text-muted-foreground",
    expense: "text-muted-foreground",
    balance: "text-muted-foreground",
  }

  const amountColorVariants = {
    income: "text-success",
    expense: "text-semantic-negative",
    balance: "text-primary",
  }

  const iconColorVariants = {
    income: "text-success",
    expense: "text-semantic-negative",
    balance: "text-primary",
  }

  return (
    <Card className={`border-2 ${variants[variant]} shadow-sm`}>
      <CardContent className="p-4 md:p-3">
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-xs sm:text-sm font-medium ${titleColorVariants[variant]} mb-1`}>{title}</p>
            <p className={`text-xl sm:text-2xl md:text-lg font-bold ${amountColorVariants[variant]}`}>{amount}</p>
          </div>
          <div className={`text-2xl sm:text-3xl md:text-2xl ${iconColorVariants[variant]}`}>{icon}</div>
        </div>
      </CardContent>
    </Card>
  )
}

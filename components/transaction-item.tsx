"use client"

import { type Transaction, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Trash2, Edit2 } from "lucide-react"

interface TransactionItemProps {
  transaction: Transaction
  onEdit: (transaction: Transaction) => void
  onDelete: (id: string) => void
}

export function TransactionItem({ transaction, onEdit, onDelete }: TransactionItemProps) {
  const categories = transaction.type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
  const category = categories.find((c) => c.id === transaction.category)
  const isIncome = transaction.type === "income"

  return (
    <div className="flex items-center justify-between p-3 sm:p-4 bg-card border border-border rounded-lg hover:shadow-sm transition-smooth">
      <div className="flex items-center gap-3 flex-1">
        <div className="text-lg sm:text-2xl">{category?.icon || "📌"}</div>
        <div className="flex-1">
          <p className="font-medium text-foreground text-sm sm:text-base">{category?.label || "Other"}</p>
          {transaction.description && (
            <p className="text-xs sm:text-sm text-muted-foreground">{transaction.description}</p>
          )}
          <p className="text-xs text-muted-foreground mt-1">{new Date(transaction.date).toLocaleDateString("en-IN")}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <p className={`text-sm sm:text-lg font-bold ${isIncome ? "text-success" : "text-semantic-negative"}`}>
          {isIncome ? "+" : "-"}₹{Math.abs(transaction.amount).toLocaleString("en-IN")}
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onEdit(transaction)}
          className="h-8 w-8 p-0 text-foreground hover:bg-accent/20 hover:text-accent rounded-full transition-smooth md:hover:bg-accent md:hover:text-accent-foreground"
        >
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(transaction.id)}
          className="h-8 w-8 p-0 text-semantic-negative hover:bg-semantic-negative/20 rounded-full transition-smooth md:hover:bg-accent md:hover:text-accent-foreground"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}

"use client"

import { useState, useMemo } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { useTransactions } from "@/hooks/use-transactions"
import { type Transaction, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "@/lib/types"
import { TransactionItem } from "./transaction-item"

export function TransactionHistory() {
  const { transactions, updateTransaction, deleteTransaction } = useTransactions()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("")
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)

  const categories = useMemo(() => {
    const allCategories = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES]
    return allCategories
  }, [])

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((t) => {
        const matchesSearch =
          t.description.toLowerCase().includes(searchTerm.toLowerCase()) || t.amount.toString().includes(searchTerm)
        const matchesCategory = !selectedCategory || t.category === selectedCategory
        return matchesSearch && matchesCategory
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [transactions, searchTerm, selectedCategory])

  const groupedByDate = useMemo(() => {
    const grouped: { [key: string]: Transaction[] } = {}
    filteredTransactions.forEach((t) => {
      const date = new Date(t.date).toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
      if (!grouped[date]) {
        grouped[date] = []
      }
      grouped[date].push(t)
    })
    return grouped
  }, [filteredTransactions])

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction)
  }

  const handleDelete = (id: string) => {
    deleteTransaction(id)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 dark:from-background dark:to-muted/10">
      <div className="max-w-4xl mx-auto p-2 sm:p-4 md:p-6">
        {/* Header */}
        <div className="mb-6 sm:mb-8 animate-slideUp">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2">All Transactions</h1>
          <p className="text-xs sm:text-sm text-muted-foreground">View and manage all your transactions</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-4 sm:mb-6 space-y-3 sm:space-y-4 animate-slideUp">
          <div className="relative">
            <Search className="absolute left-2 sm:left-3 top-2 sm:top-3 w-4 sm:w-5 h-4 sm:h-5 text-muted-foreground" />
            <Input
              placeholder="Search by description or amount..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 sm:pl-10 text-xs sm:text-sm border-border focus:border-primary"
            />
          </div>

          {/* Category Filter */}
          <div>
            <p className="text-xs sm:text-sm font-medium text-foreground mb-2">Filter by Category</p>
            <div className="flex flex-wrap gap-1 sm:gap-2">
              <button
                onClick={() => setSelectedCategory("")}
                className={`px-2 sm:px-4 py-1 sm:py-2 rounded-lg border-2 transition-all text-xs sm:text-sm ${
                  selectedCategory === ""
                    ? "border-primary bg-muted"
                    : "border-border bg-background hover:border-primary"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-2 sm:px-4 py-1 sm:py-2 rounded-lg border-2 transition-all flex items-center gap-1 sm:gap-2 ${
                    selectedCategory === cat.id
                      ? "border-primary bg-muted"
                      : "border-border bg-background hover:border-primary"
                  }`}
                >
                  <span className="text-sm sm:text-lg">{cat.icon}</span>
                  <span className="hidden sm:inline text-xs sm:text-sm font-medium text-foreground">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Transactions List */}
        <Card className="border-border shadow-sm animate-slideUp">
          <CardContent className="p-0">
            {filteredTransactions.length === 0 ? (
              <div className="text-center py-8 sm:py-12">
                <p className="text-xs sm:text-sm text-muted-foreground">No transactions found</p>
              </div>
            ) : (
              <div>
                {Object.entries(groupedByDate).map(([date, dayTransactions]) => (
                  <div key={date}>
                    <div className="px-3 sm:px-6 py-2 sm:py-3 bg-muted border-b border-border sticky top-0">
                      <h3 className="font-semibold text-xs sm:text-sm text-foreground">{date}</h3>
                    </div>
                    <div className="divide-y divide-border">
                      {dayTransactions.map((transaction) => (
                        <div key={transaction.id} className="p-2 sm:p-4">
                          <TransactionItem transaction={transaction} onEdit={handleEdit} onDelete={handleDelete} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

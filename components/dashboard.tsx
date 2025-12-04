"use client"

import { useState, useMemo } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useTransactions } from "@/hooks/use-transactions"
import { type Transaction, formatCurrency } from "@/lib/types"
import { BalanceCard } from "./balance-card"
import { TransactionItem } from "./transaction-item"
import { AddTransactionModal } from "./add-transaction-modal"

export function Dashboard() {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useTransactions()
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)

  const stats = useMemo(() => {
    const now = new Date()
    const currentMonth = transactions.filter(
      (t) => new Date(t.date).getMonth() === now.getMonth() && new Date(t.date).getFullYear() === now.getFullYear(),
    )

    const income = currentMonth.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0)

    const expense = currentMonth.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0)

    return {
      income,
      expense,
      balance: income - expense,
    }
  }, [transactions])

  const recentTransactions = useMemo(() => {
    return [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5)
  }, [transactions])

  const handleAddTransaction = (transaction: Omit<Transaction, "id">) => {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, transaction)
      setEditingTransaction(null)
    } else {
      addTransaction(transaction)
    }
  }

  const handleEditClick = (transaction: Transaction) => {
    setEditingTransaction(transaction)
    setModalOpen(true)
  }

  const handleModalOpenChange = (open: boolean) => {
    setModalOpen(open)
    if (!open) {
      setEditingTransaction(null)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 dark:from-background dark:to-muted/10">
      <div className="max-w-6xl mx-auto p-2 sm:p-4 md:p-4 lg:p-6">
        <div className="mb-4 sm:mb-6 md:mb-8 animate-slideUp md:hidden">
          <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">RupeeTrac</h1>
          <p className="text-xs sm:text-sm text-muted-foreground">Manage your finances with ease</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-4 mb-6 sm:mb-8 animate-slideUp md:mt-2">
          <BalanceCard
            title="Current Balance"
            amount={formatCurrency(stats.balance)}
            icon="💰"
            variant={stats.balance >= 0 ? "income" : "expense"}
          />
          <BalanceCard title="Total Income" amount={formatCurrency(stats.income)} icon="📈" variant="income" />
          <BalanceCard title="Total Expense" amount={formatCurrency(stats.expense)} icon="📉" variant="expense" />
        </div>

        <Card className="border-border shadow-sm mb-8 animate-slideUp">
          <CardHeader className="p-3 sm:p-4 md:p-3 pb-2 md:pb-2">
            <CardTitle className="text-foreground text-base sm:text-lg md:text-base">Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent className="p-3 sm:p-4 md:p-3 pt-1 md:pt-1">
            {recentTransactions.length === 0 ? (
              <div className="text-center py-4 sm:py-6">
                <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">No transactions yet</p>
                <Button
                  onClick={() => setModalOpen(true)}
                  className="bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth text-xs sm:text-sm"
                >
                  <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  Add Your First Transaction
                </Button>
              </div>
            ) : (
              <div className="space-y-2 sm:space-y-2 md:space-y-2">
                {recentTransactions.map((transaction) => (
                  <TransactionItem
                    key={transaction.id}
                    transaction={transaction}
                    onEdit={handleEditClick}
                    onDelete={deleteTransaction}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Floating Action Button */}
        <div className="fixed bottom-20 sm:bottom-24 md:bottom-6 right-4 sm:right-6 z-30 animate-scaleIn">
          <Button
            onClick={() => {
              setEditingTransaction(null)
              setModalOpen(true)
            }}
            className="w-12 sm:w-14 h-12 sm:h-14 rounded-full bg-accent text-accent-foreground shadow-lg hover:bg-accent/90 transition-smooth"
            size="icon"
            aria-label="Add transaction"
          >
            <Plus className="w-5 sm:w-6 h-5 sm:h-6" />
          </Button>
        </div>
      </div>

      {/* Add Transaction Modal */}
      <AddTransactionModal
        open={modalOpen}
        onOpenChange={handleModalOpenChange}
        onSave={handleAddTransaction}
        editingTransaction={editingTransaction}
      />
    </div>
  )
}

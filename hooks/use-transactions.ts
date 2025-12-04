"use client"

import { useState, useCallback } from "react"
import type { Transaction } from "@/lib/types"

const STORAGE_KEY = "rupeetrac_transactions"

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    if (typeof window === "undefined") return []
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  })

  const saveTransactions = useCallback((newTransactions: Transaction[]) => {
    setTransactions(newTransactions)
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newTransactions))
    }
  }, [])

  const addTransaction = useCallback(
    (transaction: Omit<Transaction, "id">) => {
      const newTransaction: Transaction = {
        ...transaction,
        id: Date.now().toString(),
      }
      saveTransactions([...transactions, newTransaction])
      return newTransaction
    },
    [transactions, saveTransactions],
  )

  const updateTransaction = useCallback(
    (id: string, updates: Partial<Transaction>) => {
      saveTransactions(transactions.map((t) => (t.id === id ? { ...t, ...updates } : t)))
    },
    [transactions, saveTransactions],
  )

  const deleteTransaction = useCallback(
    (id: string) => {
      saveTransactions(transactions.filter((t) => t.id !== id))
    },
    [transactions, saveTransactions],
  )

  return {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  }
}

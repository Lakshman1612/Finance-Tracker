"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, type TransactionType, type Transaction } from "@/lib/types"
import { CustomDatePicker } from "./custom-date-picker"

interface AddTransactionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (transaction: Omit<Transaction, "id">) => void
  editingTransaction?: Transaction | null
}

export function AddTransactionModal({ open, onOpenChange, onSave, editingTransaction }: AddTransactionModalProps) {
  const [type, setType] = useState<TransactionType>("expense")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])

  useEffect(() => {
    if (editingTransaction) {
      setType(editingTransaction.type)
      setAmount(editingTransaction.amount.toString())
      setCategory(editingTransaction.category)
      setDescription(editingTransaction.description)
      setDate(new Date(editingTransaction.date).toISOString().split("T")[0])
    } else {
      setAmount("")
      setCategory("")
      setDescription("")
      setDate(new Date().toISOString().split("T")[0])
    }
  }, [editingTransaction, open])

  const categories = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES

  const handleSave = () => {
    if (!amount || !category) return

    onSave({
      type,
      amount: Number.parseFloat(amount),
      category,
      description,
      date: new Date(date),
    })

    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] max-h-[75vh] md:max-h-[70vh] overflow-y-auto bg-background border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            {editingTransaction ? "Edit Transaction" : "Add Transaction"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-3 sm:space-y-4 md:space-y-4 py-2 sm:py-3 md:py-3">
          <Tabs value={type} onValueChange={(v) => setType(v as TransactionType)}>
            <TabsList className="grid w-full grid-cols-2 bg-muted p-1 md:p-2 rounded-md h-12">
              <TabsTrigger
                value="expense"
                className="text-sm sm:text-base py-2 md:py-2 rounded-sm data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-none"
              >
                Expense
              </TabsTrigger>
              <TabsTrigger
                value="income"
                className="text-sm sm:text-base py-2 md:py-2 rounded-sm data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-none"
              >
                Income
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="space-y-2">
            <Label htmlFor="amount" className="text-foreground text-sm sm:text-base">
              Amount (₹)
            </Label>
            <div className="flex items-center gap-2">
              <span className="text-lg sm:text-xl text-primary">₹</span>
              <Input
                id="amount"
                type="text"
                inputMode="decimal"
                placeholder="0"
                value={amount}
                onChange={(e) => {
                  const val = e.target.value.replace(/[^0-9.]/g, "")
                  setAmount(val)
                }}
                className="text-base sm:text-lg font-bold border-border bg-background text-foreground focus:border-primary placeholder:text-muted-foreground"
                autoFocus
              />
            </div>
          </div>

          {/* Category Selection */}
          <div className="space-y-2">
            <Label className="text-foreground text-sm sm:text-base">Category</Label>
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`p-2 sm:p-3 rounded-lg border-2 transition-all text-center ${
                    category === cat.id ? "border-primary bg-primary/10" : "border-border bg-card hover:border-primary"
                  }`}
                >
                  <div className="text-lg sm:text-2xl mb-0.5 sm:mb-1">{cat.icon}</div>
                  <p className="text-xs font-medium text-foreground line-clamp-1">{cat.label}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date" className="text-foreground text-sm sm:text-base">
              Date
            </Label>
            <CustomDatePicker value={date} onChange={setDate} />
          </div>

          {/* Description Input */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-foreground text-sm sm:text-base">
              Note (Optional)
            </Label>
            <Input
              id="description"
              placeholder="Add a note..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="text-sm sm:text-base border-border bg-card text-foreground focus:border-primary placeholder:text-muted-foreground"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 sm:gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1 border-border text-foreground hover:bg-muted text-sm sm:text-base"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={!amount || !category}
              className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 text-sm sm:text-base transition-smooth"
            >
              {editingTransaction ? "Update" : "Add"} Transaction
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

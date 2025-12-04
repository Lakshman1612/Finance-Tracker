export type TransactionType = "income" | "expense"

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  category: string
  description: string
  date: Date
}

export interface MonthlyStats {
  income: number
  expense: number
  balance: number
}

export const EXPENSE_CATEGORIES = [
  { id: "food", label: "Food & Dining", icon: "🍔" },
  { id: "commute", label: "Commute", icon: "🚌" },
  { id: "rent", label: "Rent", icon: "🏠" },
  { id: "upi", label: "UPI/Digital", icon: "📱" },
  { id: "medical", label: "Medical", icon: "⚕️" },
  { id: "utilities", label: "Utilities", icon: "💡" },
  { id: "entertainment", label: "Entertainment", icon: "🎬" },
  { id: "shopping", label: "Shopping", icon: "🛍️" },
  { id: "other", label: "Other", icon: "📌" },
]

export const INCOME_CATEGORIES = [
  { id: "salary", label: "Salary", icon: "💼" },
  { id: "freelance", label: "Freelance", icon: "💻" },
  { id: "business", label: "Business", icon: "🏢" },
  { id: "investment", label: "Investment", icon: "📈" },
  { id: "other", label: "Other", icon: "💰" },
]

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatCurrencyWithDecimals(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

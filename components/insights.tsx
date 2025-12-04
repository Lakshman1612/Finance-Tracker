"use client"

import { useMemo } from "react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useTransactions } from "@/hooks/use-transactions"
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, formatCurrency } from "@/lib/types"

export function Insights() {
  const { transactions } = useTransactions()

  const currentMonthTransactions = useMemo(() => {
    const now = new Date()
    return transactions.filter(
      (t) => new Date(t.date).getMonth() === now.getMonth() && new Date(t.date).getFullYear() === now.getFullYear(),
    )
  }, [transactions])

  const expenseBreakdown = useMemo(() => {
    const breakdown: { [key: string]: number } = {}
    currentMonthTransactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        breakdown[t.category] = (breakdown[t.category] || 0) + t.amount
      })

    return Object.entries(breakdown)
      .map(([category, amount]) => {
        const categoryData = EXPENSE_CATEGORIES.find((c) => c.id === category)
        return {
          name: categoryData?.label || "Other",
          value: amount,
          icon: categoryData?.icon || "📌",
        }
      })
      .sort((a, b) => b.value - a.value)
  }, [currentMonthTransactions])

  const incomeBreakdown = useMemo(() => {
    const breakdown: { [key: string]: number } = {}
    currentMonthTransactions
      .filter((t) => t.type === "income")
      .forEach((t) => {
        breakdown[t.category] = (breakdown[t.category] || 0) + t.amount
      })

    return Object.entries(breakdown)
      .map(([category, amount]) => {
        const categoryData = INCOME_CATEGORIES.find((c) => c.id === category)
        return {
          name: categoryData?.label || "Other",
          value: amount,
          icon: categoryData?.icon || "💰",
        }
      })
      .sort((a, b) => b.value - a.value)
  }, [currentMonthTransactions])

  const totalExpense = expenseBreakdown.reduce((sum, item) => sum + item.value, 0)
  const totalIncome = incomeBreakdown.reduce((sum, item) => sum + item.value, 0)

  const chartColors = ["#0F4C5C", "#2E8B57", "#FB8B24", "#E36414", "#06D6A0", "#FFB703"]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 dark:from-background dark:to-muted/10">
      <div className="max-w-4xl mx-auto p-4 sm:p-6">
        {/* Header */}
        <div className="mb-8 animate-slideUp">
          <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-2">Insights</h1>
          <p className="text-muted-foreground">Visualize your spending and income patterns</p>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Expense Breakdown */}
          <Card className="border-border shadow-sm animate-slideUp">
            <CardHeader>
              <CardTitle className="text-foreground">Expense Breakdown: {formatCurrency(totalExpense)}</CardTitle>
            </CardHeader>
            <CardContent>
              {expenseBreakdown.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No expenses this month</div>
              ) : (
                <>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={expenseBreakdown}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ₹${value.toLocaleString("en-IN")}`}
                        labelPosition="outside"
                        outerRadius={60}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {expenseBreakdown.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `₹${(value as number).toLocaleString("en-IN")}`} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="mt-6 space-y-2">
                    {expenseBreakdown.map((item, index) => (
                      <div key={item.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: chartColors[index % chartColors.length] }}
                          />
                          <span className="text-sm text-foreground">{item.name}</span>
                        </div>
                        <span className="text-sm font-semibold text-semantic-expense">
                          {formatCurrency(item.value)}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Income Breakdown */}
          <Card className="border-border shadow-sm animate-slideUp">
            <CardHeader>
              <CardTitle className="text-foreground">Income Breakdown: {formatCurrency(totalIncome)}</CardTitle>
            </CardHeader>
            <CardContent>
              {incomeBreakdown.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No income this month</div>
              ) : (
                <>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={incomeBreakdown}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ₹${value.toLocaleString("en-IN")}`}
                        labelPosition="outside"
                        outerRadius={60}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {incomeBreakdown.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `₹${(value as number).toLocaleString("en-IN")}`} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="mt-6 space-y-2">
                    {incomeBreakdown.map((item, index) => (
                      <div key={item.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: chartColors[index % chartColors.length] }}
                          />
                          <span className="text-sm text-foreground">{item.name}</span>
                        </div>
                        <span className="text-sm font-semibold text-semantic-income">{formatCurrency(item.value)}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-slideUp">
          <Card className="border-border shadow-sm hover:shadow-md transition-smooth">
            <CardContent className="p-6">
              <p className="text-sm font-medium text-semantic-income mb-2">Total Income</p>
              <p className="text-3xl font-bold text-semantic-income">{formatCurrency(totalIncome)}</p>
            </CardContent>
          </Card>

          <Card className="border-border shadow-sm hover:shadow-md transition-smooth">
            <CardContent className="p-6">
              <p className="text-sm font-medium text-semantic-expense mb-2">Total Expense</p>
              <p className="text-3xl font-bold text-semantic-expense">{formatCurrency(totalExpense)}</p>
            </CardContent>
          </Card>

          <Card className="border-border shadow-sm hover:shadow-md transition-smooth">
            <CardContent className="p-6">
              <p className="text-sm font-medium text-primary mb-2">This Month Balance</p>
              <p className="text-3xl font-bold text-primary">{formatCurrency(totalIncome - totalExpense)}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

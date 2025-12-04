"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface CustomDatePickerProps {
  value: string
  onChange: (date: string) => void
}

export function CustomDatePicker({ value, onChange }: CustomDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [displayMonth, setDisplayMonth] = useState(new Date(value || new Date()))

  const daysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay()

  const days = []
  const firstDay = firstDayOfMonth(displayMonth)
  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }
  for (let i = 1; i <= daysInMonth(displayMonth); i++) {
    days.push(i)
  }

  const handleSelectDate = (day: number) => {
    const newDate = new Date(displayMonth.getFullYear(), displayMonth.getMonth(), day)
    onChange(newDate.toISOString().split("T")[0])
    setIsOpen(false)
  }

  const currentDate = new Date(value)
  const isCurrentMonth =
    currentDate.getFullYear() === displayMonth.getFullYear() && currentDate.getMonth() === displayMonth.getMonth()

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3 py-2 text-sm border border-border bg-card text-foreground rounded-md hover:bg-muted transition-colors flex items-center justify-between"
      >
        <span>{value}</span>
        <span className="text-muted-foreground">📅</span>
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 p-3 bg-card border border-border rounded-lg shadow-lg w-64">
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={() => setDisplayMonth(new Date(displayMonth.getFullYear(), displayMonth.getMonth() - 1))}
              className="p-1 hover:bg-muted rounded transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-foreground" />
            </button>
            <h3 className="text-sm text-foreground font-semibold">
              {displayMonth.toLocaleDateString("en-US", { month: "short", year: "numeric" })}
            </h3>
            <button
              onClick={() => setDisplayMonth(new Date(displayMonth.getFullYear(), displayMonth.getMonth() + 1))}
              className="p-1 hover:bg-muted rounded transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-foreground" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-0.5 mb-3">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
              <div key={day} className="text-center text-xs font-semibold text-muted-foreground">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-0.5 mb-3">
            {days.map((day, idx) => (
              <button
                key={idx}
                onClick={() => day && handleSelectDate(day)}
                disabled={!day}
                className={`p-1 text-xs rounded transition-colors ${
                  !day
                    ? "text-muted-foreground cursor-default"
                    : isCurrentMonth && currentDate.getDate() === day
                      ? "bg-primary text-primary-foreground font-bold"
                      : "text-foreground hover:bg-muted"
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          <div className="flex gap-2 justify-center text-xs">
            <button
              onClick={() => {
                onChange(new Date().toISOString().split("T")[0])
                setIsOpen(false)
              }}
              className="text-primary hover:text-primary/80 transition-colors"
            >
              Today
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

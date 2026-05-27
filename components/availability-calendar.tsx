'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

interface DayAvailability {
  date: Date
  slotsAvailable: number
  status: 'available' | 'limited' | 'full' | 'closed'
}

interface AvailabilityCalendarProps {
  selectedDate: Date | null
  onDateSelect: (date: Date) => void
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'available':
      return 'bg-green-500 dark:bg-green-600'
    case 'limited':
      return 'bg-yellow-500 dark:bg-yellow-600'
    case 'full':
      return 'bg-red-500 dark:bg-red-600'
    case 'closed':
      return 'bg-gray-400 dark:bg-gray-600'
    default:
      return 'bg-gray-300 dark:bg-gray-700'
  }
}

const getStatusLabel = (status: string, slots: number) => {
  switch (status) {
    case 'available':
      return `${slots} slots available`
    case 'limited':
      return `${slots} slots available (limited)`
    case 'full':
      return 'No slots available'
    case 'closed':
      return 'Closed'
    default:
      return 'Not available'
  }
}

export function AvailabilityCalendar({
  selectedDate,
  onDateSelect,
}: AvailabilityCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const generateAvailability = (date: Date): DayAvailability => {
    const dayOfWeek = date.getDay()
    // Sundays are closed
    if (dayOfWeek === 0) {
      return {
        date,
        slotsAvailable: 0,
        status: 'closed',
      }
    }

    // Mock availability based on date
    const dateStr = date.toISOString().split('T')[0]
    const hash = dateStr.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    const slots = (hash % 15) + 1 // 1-15 slots

    let status: 'available' | 'limited' | 'full' | 'closed' = 'full'
    if (slots >= 5) status = 'available'
    else if (slots > 0) status = 'limited'

    return {
      date,
      slotsAvailable: slots,
      status,
    }
  }

  const monthDays = getDaysInMonth(currentMonth)
  const firstDay = getFirstDayOfMonth(currentMonth)
  const days = []

  // Empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }

  // Days of the month
  for (let i = 1; i <= monthDays; i++) {
    days.push(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i)
    )
  }

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
  }

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
  }

  const isDateInPast = (date: Date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return date < today
  }

  const isDateSelected = (date: Date) => {
    return (
      selectedDate &&
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
    )
  }

  return (
    <div className="w-full bg-card rounded-xl border border-border p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">
            {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </h3>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={prevMonth}
              className="h-8 w-8 p-0"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={nextMonth}
              className="h-8 w-8 p-0"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-center text-xs font-semibold text-muted-foreground">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-2">
          {days.map((day, idx) => {
            if (!day) {
              return <div key={`empty-${idx}`} className="aspect-square" />
            }

            const availability = generateAvailability(day)
            const isPast = isDateInPast(day)
            const isSelected = isDateSelected(day)

            return (
              <TooltipProvider key={day.toISOString()}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => !isPast && onDateSelect(day)}
                      disabled={isPast || availability.status === 'closed'}
                      className={`aspect-square rounded-lg flex flex-col items-center justify-center text-xs font-medium transition-all ${
                        isSelected
                          ? 'ring-2 ring-gold ring-offset-2 dark:ring-offset-slate-950'
                          : ''
                      } ${isPast ? 'opacity-50 cursor-not-allowed' : ''} ${
                        availability.status === 'closed' && !isPast
                          ? 'cursor-not-allowed opacity-50'
                          : ''
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-white dark:text-white font-semibold ${getStatusColor(
                          availability.status
                        )}`}
                      >
                        {day.getDate()}
                      </div>
                    </button>
                  </TooltipTrigger>
                  {!isPast && (
                    <TooltipContent className="bg-foreground text-background dark:bg-background dark:text-foreground border-gold/20">
                      {getStatusLabel(availability.status, availability.slotsAvailable)}
                    </TooltipContent>
                  )}
                </Tooltip>
              </TooltipProvider>
            )
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="pt-6 border-t border-border/50">
        <p className="text-xs font-medium text-muted-foreground mb-3">Availability Status:</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-green-500 dark:bg-green-600" />
            <span className="text-xs text-muted-foreground">5+ slots</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-yellow-500 dark:bg-yellow-600" />
            <span className="text-xs text-muted-foreground">1-4 slots</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-500 dark:bg-red-600" />
            <span className="text-xs text-muted-foreground">Full</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-gray-400 dark:bg-gray-600" />
            <span className="text-xs text-muted-foreground">Closed</span>
          </div>
        </div>
      </div>
    </div>
  )
}

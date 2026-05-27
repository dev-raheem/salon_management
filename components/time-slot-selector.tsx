'use client'

import { Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface TimeSlot {
  time: string
  available: boolean
}

interface TimeSlotselectorProps {
  date: Date | null
  selectedTime: string | null
  onTimeSelect: (time: string) => void
}

const generateTimeSlots = (date: Date | null): TimeSlot[] => {
  if (!date) return []

  const dayOfWeek = date.getDay()
  // Sundays are closed
  if (dayOfWeek === 0) {
    return []
  }

  // Mock availability based on date
  const dateStr = date.toISOString().split('T')[0]
  const hash = dateStr.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  const availableSlots = (hash % 14) + 1

  // Generate 14 slots from 10 AM to 5:30 PM
  const slots: TimeSlot[] = []
  const baseHour = 10

  for (let i = 0; i < 14; i++) {
    const hour = baseHour + Math.floor(i / 2)
    const minutes = i % 2 === 0 ? 0 : 30
    const time = `${hour.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`

    slots.push({
      time,
      available: i < availableSlots,
    })
  }

  return slots
}

export function TimeSlotselector({ date, selectedTime, onTimeSelect }: TimeSlotselectorProps) {
  const timeSlots = generateTimeSlots(date)

  if (!date) {
    return (
      <div className="w-full bg-card rounded-xl border border-border p-6 text-center">
        <Clock className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
        <p className="text-muted-foreground">Select a date to see available times</p>
      </div>
    )
  }

  const dayOfWeek = date.getDay()
  if (dayOfWeek === 0) {
    return (
      <div className="w-full bg-card rounded-xl border border-border p-6 text-center">
        <Clock className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
        <p className="text-muted-foreground">We&apos;re closed on Sundays</p>
      </div>
    )
  }

  const availableCount = timeSlots.filter((s) => s.available).length

  return (
    <div className="w-full bg-card rounded-xl border border-border p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Available Times for {date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
        </h3>
        <p className="text-sm text-muted-foreground">
          {availableCount === 0 ? (
            <span className="text-red-600 dark:text-red-400 font-medium">No slots available for this date</span>
          ) : (
            <span className="text-green-600 dark:text-green-400 font-medium">{availableCount} slots available</span>
          )}
        </p>
      </div>

      {availableCount === 0 ? (
        <div className="text-center py-8">
          <p className="text-muted-foreground">Please select another date</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2">
          {timeSlots.map((slot) => (
            <Button
              key={slot.time}
              onClick={() => onTimeSelect(slot.time)}
              disabled={!slot.available}
              variant={selectedTime === slot.time ? 'default' : 'outline'}
              className={`h-10 text-xs font-medium transition-all ${
                !slot.available ? 'opacity-40 cursor-not-allowed' : ''
              } ${selectedTime === slot.time ? 'bg-gold hover:bg-gold/90 text-black' : ''}`}
            >
              {slot.time}
            </Button>
          ))}
        </div>
      )}

      <div className="mt-6 p-4 bg-muted/50 rounded-lg">
        <p className="text-xs text-muted-foreground">
          <span className="font-semibold">Operating hours:</span> 10:00 AM - 5:30 PM, Closed on Sundays
        </p>
      </div>
    </div>
  )
}

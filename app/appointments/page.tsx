'use client'

import { SmartBookingForm } from '@/components/smart-booking-form'
import { BookingForm } from '@/components/booking-form'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

export default function AppointmentsPage() {
  const [viewMode, setViewMode] = useState<'smart' | 'classic'>('smart')

  const handleSmartBooking = (data: any) => {
    console.log('[v0] Smart booking submitted:', data)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/5 to-background dark:from-background dark:via-primary/5 dark:to-background">
      {/* Decorative elements */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="fixed bottom-20 left-0 w-80 h-80 bg-gold/3 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="relative p-8 sm:p-12 lg:p-16">
        {/* View toggle */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <Button
            variant={viewMode === 'smart' ? 'default' : 'outline'}
            onClick={() => setViewMode('smart')}
            className={viewMode === 'smart' ? 'bg-gold hover:bg-gold/90 text-black' : ''}
          >
            Smart Scheduling
          </Button>
          <Button
            variant={viewMode === 'classic' ? 'default' : 'outline'}
            onClick={() => setViewMode('classic')}
            className={viewMode === 'classic' ? 'bg-gold hover:bg-gold/90 text-black' : ''}
          >
            Classic Booking
          </Button>
        </div>

        {/* Forms */}
        {viewMode === 'smart' ? (
          <SmartBookingForm onSubmit={handleSmartBooking} />
        ) : (
          <BookingForm />
        )}
      </div>
    </div>
  )
}

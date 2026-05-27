'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { AvailabilityCalendar } from './availability-calendar'
import { TimeSlotselector } from './time-slot-selector'
import { Card } from '@/components/ui/card'

const CUSTOMERS = [
  { id: '1', name: 'Emily Johnson' },
  { id: '2', name: 'Sarah Williams' },
  { id: '3', name: 'Jessica Brown' },
  { id: '4', name: 'Lisa Davis' },
]

const SERVICES = [
  { id: '1', name: 'Hair Cut', duration: 45, price: 60 },
  { id: '2', name: 'Hair Color', duration: 90, price: 120 },
  { id: '3', name: 'Styling', duration: 60, price: 85 },
  { id: '4', name: 'Facial', duration: 60, price: 100 },
  { id: '5', name: 'Manicure', duration: 45, price: 50 },
]

const STAFF = [
  { id: '1', name: 'Sarah Johnson - Senior Stylist' },
  { id: '2', name: 'Mike Smith - Manager' },
  { id: '3', name: 'James Wilson - Manager' },
]

interface SmartBookingFormProps {
  onSubmit?: (data: any) => void
}

export function SmartBookingForm({ onSubmit }: SmartBookingFormProps) {
  const [step, setStep] = useState<'customer' | 'service' | 'date' | 'time' | 'staff' | 'confirm'>(
    'customer'
  )
  const [customerId, setCustomerId] = useState('')
  const [serviceId, setServiceId] = useState('')
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [staffId, setStaffId] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const selectedCustomer = CUSTOMERS.find((c) => c.id === customerId)
  const selectedService = SERVICES.find((s) => s.id === serviceId)
  const selectedStaff = STAFF.find((s) => s.id === staffId)

  const handleNext = () => {
    if (step === 'customer' && !customerId) {
      toast.error('Please select a customer')
      return
    }
    if (step === 'service' && !serviceId) {
      toast.error('Please select a service')
      return
    }
    if (step === 'date' && !selectedDate) {
      toast.error('Please select a date')
      return
    }
    if (step === 'time' && !selectedTime) {
      toast.error('Please select a time')
      return
    }

    const steps: Array<'customer' | 'service' | 'date' | 'time' | 'staff' | 'confirm'> = [
      'customer',
      'service',
      'date',
      'time',
      'staff',
      'confirm',
    ]
    const currentIndex = steps.indexOf(step)
    if (currentIndex < steps.length - 1) {
      setStep(steps[currentIndex + 1])
    }
  }

  const handleBack = () => {
    const steps: Array<'customer' | 'service' | 'date' | 'time' | 'staff' | 'confirm'> = [
      'customer',
      'service',
      'date',
      'time',
      'staff',
      'confirm',
    ]
    const currentIndex = steps.indexOf(step)
    if (currentIndex > 0) {
      setStep(steps[currentIndex - 1])
    }
  }

  const handleSubmit = () => {
    if (!customerId || !serviceId || !selectedDate || !selectedTime) {
      toast.error('Please fill all required fields')
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      const bookingData = {
        customerId,
        serviceId,
        date: selectedDate.toISOString().split('T')[0],
        time: selectedTime,
        staffId: staffId || undefined,
      }

      toast.success('Appointment booked successfully!')
      onSubmit?.(bookingData)
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Progress indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {[
            { id: 'customer', label: 'Customer' },
            { id: 'service', label: 'Service' },
            { id: 'date', label: 'Date' },
            { id: 'time', label: 'Time' },
            { id: 'staff', label: 'Staff' },
            { id: 'confirm', label: 'Confirm' },
          ].map((s, idx, arr) => (
            <div key={s.id} className="flex items-center flex-1">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold text-sm transition-all ${
                  step === s.id
                    ? 'bg-gold text-black'
                    : arr.findIndex((x) => x.id === step) > idx
                      ? 'bg-green-600 text-white'
                      : 'bg-muted text-muted-foreground'
                }`}
              >
                {arr.findIndex((x) => x.id === step) > idx ? '✓' : idx + 1}
              </div>
              <span className="text-xs font-medium text-muted-foreground ml-2">{s.label}</span>
              {idx < arr.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-2 rounded-full transition-all ${
                    arr.findIndex((x) => x.id === step) > idx ? 'bg-green-600' : 'bg-muted'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step content */}
      <Card className="p-8">
        {step === 'customer' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Select Customer</h2>
            <Select value={customerId} onValueChange={setCustomerId}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Choose a customer" />
              </SelectTrigger>
              <SelectContent>
                {CUSTOMERS.map((customer) => (
                  <SelectItem key={customer.id} value={customer.id}>
                    {customer.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input placeholder="Or enter new customer name" className="mt-4" />
          </div>
        )}

        {step === 'service' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Select Service</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {SERVICES.map((service) => (
                <div
                  key={service.id}
                  onClick={() => setServiceId(service.id)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    serviceId === service.id
                      ? 'border-gold bg-gold/10'
                      : 'border-border hover:border-gold/50'
                  }`}
                >
                  <p className="font-semibold text-foreground">{service.name}</p>
                  <p className="text-sm text-muted-foreground">{service.duration} min • ${service.price}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 'date' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground mb-4">Select Date</h2>
            <AvailabilityCalendar selectedDate={selectedDate} onDateSelect={setSelectedDate} />
          </div>
        )}

        {step === 'time' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground mb-4">Select Time</h2>
            <TimeSlotselector date={selectedDate} selectedTime={selectedTime} onTimeSelect={setSelectedTime} />
          </div>
        )}

        {step === 'staff' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Preferred Staff (Optional)</h2>
            <Select value={staffId} onValueChange={setStaffId}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a staff member (optional)" />
              </SelectTrigger>
              <SelectContent>
                {STAFF.map((staff) => (
                  <SelectItem key={staff.id} value={staff.id}>
                    {staff.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {step === 'confirm' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Confirm Booking</h2>
            <div className="space-y-4 bg-muted/50 p-6 rounded-lg">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Customer</p>
                  <p className="font-semibold text-foreground">{selectedCustomer?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Service</p>
                  <p className="font-semibold text-foreground">{selectedService?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-semibold text-foreground">
                    {selectedDate?.toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Time</p>
                  <p className="font-semibold text-foreground">{selectedTime}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="font-semibold text-foreground">{selectedService?.duration} minutes</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Price</p>
                  <p className="font-semibold text-gold">${selectedService?.price}</p>
                </div>
              </div>
              {selectedStaff && (
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">Staff Member</p>
                  <p className="font-semibold text-foreground">{selectedStaff?.name}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </Card>

      {/* Navigation */}
      <div className="flex gap-4 mt-6">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={step === 'customer'}
          className="flex-1"
        >
          Back
        </Button>
        {step !== 'confirm' ? (
          <Button onClick={handleNext} className="flex-1">
            Next
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={isLoading}
            className="flex-1 bg-gold hover:bg-gold/90 text-black"
          >
            {isLoading ? 'Booking...' : 'Confirm Booking'}
          </Button>
        )}
      </div>
    </div>
  )
}

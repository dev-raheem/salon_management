'use client'

import { useState } from 'react'
import { User, Phone, Mail, Users, Scissors, Calendar, Clock, MapPin, MapPinOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { toast } from 'sonner'

interface BookingFormData {
  name: string
  contact: string
  email: string
  category: string
  service: string
  date: string
  time: string
  location: string
  area: string
}

const CATEGORIES = ['Gents', 'Facials', 'Ladies', 'Kids']
const SERVICES = {
  'Gents': ['Hair Cut', 'Hair Color', 'Beard Trim', 'Shampoo & Conditioning'],
  'Facials': ['Basic Facial', 'Hydrating Facial', 'Anti-Aging Facial', 'Chemical Peel'],
  'Ladies': ['Hair Cut', 'Hair Color', 'Blow Dry', 'Hair Treatment', 'Styling'],
  'Kids': ['Hair Cut', 'Hair Color', 'Styling']
}

const LOCATIONS = ['Varanasi', 'Delhi', 'Mumbai', 'Bangalore']
const AREAS = {
  'Varanasi': ['Mahmoorganag Road', 'Dashashwamedh', 'Asi Ghat', 'Lanka'],
  'Delhi': ['Connaught Place', 'Karol Bagh', 'Sector 18', 'Noida'],
  'Mumbai': ['Bandra', 'Andheri', 'Dadar', 'BKC'],
  'Bangalore': ['Koramangala', 'Whitefield', 'MG Road', 'Indiranagar']
}

const TIME_SLOTS = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  '05:00 PM', '05:30 PM'
]

export function BookingForm() {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    contact: '',
    email: '',
    category: '',
    service: '',
    date: '',
    time: '',
    location: '',
    area: '',
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (field: keyof BookingFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleCategoryChange = (value: string) => {
    handleInputChange('category', value)
    handleInputChange('service', '')
  }

  const handleLocationChange = (value: string) => {
    handleInputChange('location', value)
    handleInputChange('area', '')
  }

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      toast.error('Please enter your name')
      return false
    }
    if (!formData.contact.trim() || formData.contact.length < 10) {
      toast.error('Please enter a valid contact number')
      return false
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      toast.error('Please enter a valid email address')
      return false
    }
    if (!formData.category) {
      toast.error('Please select a category')
      return false
    }
    if (!formData.service) {
      toast.error('Please select a service')
      return false
    }
    if (!formData.date) {
      toast.error('Please select a date')
      return false
    }
    if (!formData.time) {
      toast.error('Please select a time')
      return false
    }
    if (!formData.location) {
      toast.error('Please select a location')
      return false
    }
    if (!formData.area) {
      toast.error('Please select an area')
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to book appointment')
      }

      const data = await response.json()
      toast.success('Appointment booked successfully! We will call you to confirm.')
      
      setFormData({
        name: '',
        contact: '',
        email: '',
        category: '',
        service: '',
        date: '',
        time: '',
        location: '',
        area: '',
      })
    } catch (error) {
      toast.error('Failed to book appointment. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const availableServices = formData.category ? SERVICES[formData.category as keyof typeof SERVICES] : []
  const availableAreas = formData.location ? AREAS[formData.location as keyof typeof AREAS] : []

  const minDate = new Date().toISOString().split('T')[0]

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
      {/* Premium Card Container */}
      <div className="backdrop-blur-sm bg-card/80 dark:bg-card/50 border border-border/50 rounded-3xl p-10 shadow-2xl dark:shadow-2xl/20 transition-all duration-500">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-center text-foreground mb-2 tracking-tight">Book an Appointment Online</h1>
          <div className="w-16 h-1 bg-gradient-to-r from-gold via-gold to-gold/40 mx-auto rounded-full mb-6"></div>
          
          <div className="space-y-3 text-center text-sm leading-relaxed text-muted-foreground">
            <p className="font-medium">Our online bookings service operates between 10:00 a.m. and 6:00 p.m.</p>
            <p>During opening hours, we&apos;ll call you back within 1 hour to confirm your appointment. Outside opening hours we will call you soon after 10:00 a.m.</p>
            <p className="text-xs pt-2 italic">Your data is safe with us! We will only use your details to process your salon booking, and won&apos;t share them with third parties.</p>
          </div>
        </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        {/* Name */}
        <div className="relative group">
          <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-widest">
            <User size={16} className="text-gold group-focus-within:text-gold/80 transition-colors" />
            Name
            <span className="text-gold">*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder="Enter your name"
            className="w-full bg-transparent border-0 border-b-2 border-border/60 pb-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/100 focus:shadow-[0_2px_8px_rgba(201,166,70,0.1)] dark:focus:shadow-[0_2px_8px_rgba(201,166,70,0.2)] transition-all duration-300 text-sm"
          />
        </div>

        {/* Category */}
        <div className="group">
          <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-widest">
            <Users size={16} className="text-gold group-focus-within:text-gold/80 transition-colors" />
            Category
            <span className="text-gold">*</span>
          </label>
          <Select value={formData.category} onValueChange={handleCategoryChange}>
            <SelectTrigger className="border-0 border-b-2 border-border/60 rounded-none pb-3 bg-transparent focus:ring-0 focus:border-gold/100 focus:shadow-[0_2px_8px_rgba(201,166,70,0.1)] dark:focus:shadow-[0_2px_8px_rgba(201,166,70,0.2)] transition-all duration-300 text-sm">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent className="border border-border/50 bg-card/95 dark:bg-card/90 shadow-xl">
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat} className="cursor-pointer">{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Contact */}
        <div className="group">
          <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-widest">
            <Phone size={16} className="text-gold group-focus-within:text-gold/80 transition-colors" />
            Contact
            <span className="text-gold">*</span>
          </label>
          <input
            type="tel"
            value={formData.contact}
            onChange={(e) => handleInputChange('contact', e.target.value)}
            placeholder="Enter your phone number"
            className="w-full bg-transparent border-0 border-b-2 border-border/60 pb-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/100 focus:shadow-[0_2px_8px_rgba(201,166,70,0.1)] dark:focus:shadow-[0_2px_8px_rgba(201,166,70,0.2)] transition-all duration-300 text-sm"
          />
        </div>

        {/* Service */}
        <div className="group">
          <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-widest">
            <Scissors size={16} className="text-gold group-focus-within:text-gold/80 transition-colors" />
            Service
            <span className="text-gold">*</span>
          </label>
          <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
            <SelectTrigger className="border-0 border-b-2 border-border/60 rounded-none pb-3 bg-transparent focus:ring-0 focus:border-gold/100 focus:shadow-[0_2px_8px_rgba(201,166,70,0.1)] dark:focus:shadow-[0_2px_8px_rgba(201,166,70,0.2)] transition-all duration-300 text-sm">
              <SelectValue placeholder="Select service" />
            </SelectTrigger>
            <SelectContent className="border border-border/50 bg-card/95 dark:bg-card/90 shadow-xl">
              {availableServices.map((svc) => (
                <SelectItem key={svc} value={svc} className="cursor-pointer">{svc}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Email */}
        <div className="group">
          <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-widest">
            <Mail size={16} className="text-gold group-focus-within:text-gold/80 transition-colors" />
            Email Id
            <span className="text-gold">*</span>
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            placeholder="Enter your email"
            className="w-full bg-transparent border-0 border-b-2 border-border/60 pb-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/100 focus:shadow-[0_2px_8px_rgba(201,166,70,0.1)] dark:focus:shadow-[0_2px_8px_rgba(201,166,70,0.2)] transition-all duration-300 text-sm"
          />
        </div>

        {/* Date */}
        <div className="group">
          <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-widest">
            <Calendar size={16} className="text-gold group-focus-within:text-gold/80 transition-colors" />
            Date
            <span className="text-gold">*</span>
          </label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => handleInputChange('date', e.target.value)}
            min={minDate}
            className="w-full bg-transparent border-0 border-b-2 border-border/60 pb-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/100 focus:shadow-[0_2px_8px_rgba(201,166,70,0.1)] dark:focus:shadow-[0_2px_8px_rgba(201,166,70,0.2)] transition-all duration-300 text-sm"
          />
        </div>

        {/* Location */}
        <div className="group">
          <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-widest">
            <MapPin size={16} className="text-gold group-focus-within:text-gold/80 transition-colors" />
            Location
            <span className="text-gold">*</span>
          </label>
          <Select value={formData.location} onValueChange={handleLocationChange}>
            <SelectTrigger className="border-0 border-b-2 border-border/60 rounded-none pb-3 bg-transparent focus:ring-0 focus:border-gold/100 focus:shadow-[0_2px_8px_rgba(201,166,70,0.1)] dark:focus:shadow-[0_2px_8px_rgba(201,166,70,0.2)] transition-all duration-300 text-sm">
              <SelectValue placeholder="Select location" />
            </SelectTrigger>
            <SelectContent className="border border-border/50 bg-card/95 dark:bg-card/90 shadow-xl">
              {LOCATIONS.map((loc) => (
                <SelectItem key={loc} value={loc} className="cursor-pointer">{loc}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Time */}
        <div className="group">
          <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-widest">
            <Clock size={16} className="text-gold group-focus-within:text-gold/80 transition-colors" />
            Time
            <span className="text-gold">*</span>
          </label>
          <Select value={formData.time} onValueChange={(value) => handleInputChange('time', value)}>
            <SelectTrigger className="border-0 border-b-2 border-border/60 rounded-none pb-3 bg-transparent focus:ring-0 focus:border-gold/100 focus:shadow-[0_2px_8px_rgba(201,166,70,0.1)] dark:focus:shadow-[0_2px_8px_rgba(201,166,70,0.2)] transition-all duration-300 text-sm">
              <SelectValue placeholder="Select time" />
            </SelectTrigger>
            <SelectContent className="border border-border/50 bg-card/95 dark:bg-card/90 shadow-xl">
              {TIME_SLOTS.map((slot) => (
                <SelectItem key={slot} value={slot} className="cursor-pointer">{slot}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Area */}
        <div className="group">
          <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-widest">
            <MapPinOff size={16} className="text-gold group-focus-within:text-gold/80 transition-colors" />
            Area
            <span className="text-gold">*</span>
          </label>
          <Select value={formData.area} onValueChange={(value) => handleInputChange('area', value)}>
            <SelectTrigger className="border-0 border-b-2 border-border/60 rounded-none pb-3 bg-transparent focus:ring-0 focus:border-gold/100 focus:shadow-[0_2px_8px_rgba(201,166,70,0.1)] dark:focus:shadow-[0_2px_8px_rgba(201,166,70,0.2)] transition-all duration-300 text-sm">
              <SelectValue placeholder="Select area" />
            </SelectTrigger>
            <SelectContent className="border border-border/50 bg-card/95 dark:bg-card/90 shadow-xl">
              {availableAreas.map((area) => (
                <SelectItem key={area} value={area} className="cursor-pointer">{area}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex flex-col items-center gap-6 pt-6 border-t border-border/50">
        <button
          type="submit"
          disabled={isLoading}
          className="relative group/btn px-14 py-4 font-bold text-base tracking-wide uppercase overflow-hidden rounded-xl transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
          style={{
            background: isLoading 
              ? 'linear-gradient(135deg, #C9A646 0%, #B8942A 50%, #C9A646 100%)'
              : 'linear-gradient(135deg, #E8C547 0%, #C9A646 50%, #B8942A 100%)',
            backgroundSize: '200% 200%',
            animation: isLoading ? 'none' : 'none'
          }}
        >
          {/* Glow effect background */}
          <div className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500 blur-2xl bg-gradient-to-r from-gold via-gold to-gold/40 -z-10" />
          
          {/* Shine effect */}
          <div className="absolute -inset-full top-1/2 h-px w-full bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover/btn:opacity-100 transform -skew-x-12 group-hover/btn:-translate-x-full transition-all duration-1000" />
          
          {/* Content */}
          <span className="relative flex items-center justify-center gap-2 text-black group-hover/btn:text-black transition-colors">
            {isLoading ? (
              <>
                <span className="inline-block w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                Booking...
              </>
            ) : (
              'Book Appointment'
            )}
          </span>

          {/* Bottom glow */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500 blur-sm" />
        </button>
        
        <div className="text-center pt-4">
          <p className="text-muted-foreground text-sm mb-3 font-medium">OR</p>
          <p className="text-muted-foreground">
            Call us <span className="text-gold font-bold text-base hover:text-gold/80 transition-colors">@ 1800 212 56657</span>
          </p>
        </div>
      </div>
    </div>
    </form>
  )
}

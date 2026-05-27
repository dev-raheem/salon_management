'use client'

import { useRouter, useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Edit2, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Customer } from '@/app/customers/page'

// Mock data - in real app this would come from database
const MOCK_CUSTOMERS: Record<string, Customer> = {
  '1': {
    id: '1',
    name: 'Emily Johnson',
    phone: '+1 (555) 123-4567',
    email: 'emily@example.com',
    gender: 'Female',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    visits: 12,
    totalSpent: 1200,
    lastVisit: '2024-04-15',
    services: ['Hair Cut', 'Hair Color'],
    appointments: [
      { date: '2024-04-15', service: 'Hair Cut', price: 60 },
      { date: '2024-04-10', service: 'Hair Color', price: 120 },
      { date: '2024-03-20', service: 'Hair Cut', price: 60 },
    ],
    notes: 'Prefers morning appointments',
  },
  '2': {
    id: '2',
    name: 'Sarah Williams',
    phone: '+1 (555) 234-5678',
    email: 'sarah@example.com',
    gender: 'Female',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    visits: 8,
    totalSpent: 800,
    lastVisit: '2024-04-20',
    services: ['Hair Cut', 'Styling'],
    appointments: [
      { date: '2024-04-20', service: 'Styling', price: 85 },
      { date: '2024-04-01', service: 'Hair Cut', price: 60 },
    ],
    notes: '',
  },
  '3': {
    id: '3',
    name: 'Jessica Brown',
    phone: '+1 (555) 345-6789',
    email: 'jessica@example.com',
    gender: 'Female',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica',
    visits: 15,
    totalSpent: 1500,
    lastVisit: '2024-04-18',
    services: ['Facial', 'Manicure', 'Hair Cut'],
    appointments: [
      { date: '2024-04-18', service: 'Facial', price: 100 },
      { date: '2024-04-10', service: 'Manicure', price: 50 },
      { date: '2024-04-01', service: 'Hair Cut', price: 60 },
    ],
    notes: 'VIP customer - loyal for 2+ years',
  },
  '4': {
    id: '4',
    name: 'Lisa Davis',
    phone: '+1 (555) 456-7890',
    email: 'lisa@example.com',
    gender: 'Female',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
    visits: 6,
    totalSpent: 600,
    lastVisit: '2024-04-10',
    services: ['Hair Cut'],
    appointments: [
      { date: '2024-04-10', service: 'Hair Cut', price: 60 },
      { date: '2024-03-20', service: 'Hair Cut', price: 60 },
    ],
    notes: '',
  },
}

export default function CustomerProfilePage() {
  const router = useRouter()
  const params = useParams()
  const customerId = params.id as string

  const customer = MOCK_CUSTOMERS[customerId]

  if (!customer) {
    return (
      <div className="p-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Customer Not Found</h1>
          <Link href="/customers">
            <Button variant="outline">Back to Customers</Button>
          </Link>
        </div>
      </div>
    )
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.back()}
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        <Button className="gap-2">
          <Edit2 className="w-4 h-4" />
          Edit Profile
        </Button>
      </div>

      {/* Profile Header Card */}
      <Card className="bg-card border-border p-8 mb-8">
        <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border-4 border-primary/20">
              {customer.image ? (
                <Image
                  src={customer.image}
                  alt={customer.name}
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              ) : (
                <User className="w-16 h-16 text-primary" />
              )}
            </div>
          </div>

          {/* Basic Info */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-foreground mb-2">{customer.name}</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <p className="text-sm text-muted-foreground font-medium">Phone</p>
                <p className="text-lg text-foreground mt-1">{customer.phone}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Email</p>
                <p className="text-lg text-foreground mt-1">{customer.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Gender</p>
                <p className="text-lg text-foreground mt-1">{customer.gender || 'Not specified'}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Last Visit</p>
                <p className="text-lg text-foreground mt-1">{formatDate(customer.lastVisit)}</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-card border-border p-6">
          <p className="text-sm text-muted-foreground font-medium">Total Visits</p>
          <p className="text-3xl font-bold text-foreground mt-2">{customer.visits}</p>
        </Card>
        <Card className="bg-card border-border p-6">
          <p className="text-sm text-muted-foreground font-medium">Total Spent</p>
          <p className="text-3xl font-bold text-foreground mt-2">{formatCurrency(customer.totalSpent)}</p>
        </Card>
        <Card className="bg-card border-border p-6">
          <p className="text-sm text-muted-foreground font-medium">Services Used</p>
          <p className="text-3xl font-bold text-foreground mt-2">{customer.services.length}</p>
        </Card>
      </div>

      {/* Services */}
      <Card className="bg-card border-border p-6 mb-8">
        <h2 className="text-xl font-bold text-foreground mb-4">Services Taken</h2>
        <div className="flex flex-wrap gap-2">
          {customer.services.map((service) => (
            <Badge key={service} variant="secondary" className="px-3 py-1.5">
              {service}
            </Badge>
          ))}
        </div>
      </Card>

      {/* Notes */}
      {customer.notes && (
        <Card className="bg-card border-border p-6 mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4">Notes</h2>
          <p className="text-foreground">{customer.notes}</p>
        </Card>
      )}

      {/* Visit History */}
      <Card className="bg-card border-border p-6">
        <h2 className="text-xl font-bold text-foreground mb-6">Visit History</h2>
        <div className="space-y-4">
          {customer.appointments && customer.appointments.length > 0 ? (
            customer.appointments.map((appointment, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors"
              >
                <div className="flex-1">
                  <p className="font-medium text-foreground">{appointment.service}</p>
                  <p className="text-sm text-muted-foreground mt-1">{formatDate(appointment.date)}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">{formatCurrency(appointment.price)}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-muted-foreground text-center py-8">No appointments yet</p>
          )}
        </div>
      </Card>
    </div>
  )
}

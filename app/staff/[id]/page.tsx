'use client'

import { useParams, useRouter } from 'next/navigation'
import { Staff } from '@/components/staff-table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { ArrowLeft, Edit, Mail, Phone, Calendar, Users, Clock, FileText } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const MOCK_STAFF: Record<string, Staff> = {
  '1': {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Senior Stylist',
    phone: '+1 (555) 123-4567',
    email: 'sarah@salon.com',
    status: 'active',
    gender: 'Female',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    specialties: ['Hair Cut', 'Hair Color', 'Styling'],
    clientsServed: 45,
    joinDate: '2020-06-15',
    schedule: 'Mon-Fri 9AM-6PM',
    notes: 'Expert in color treatments and modern styling techniques.',
  },
  '2': {
    id: '2',
    name: 'Mike Smith',
    role: 'Manager',
    phone: '+1 (555) 234-5678',
    email: 'mike@salon.com',
    status: 'active',
    gender: 'Male',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    specialties: ['Management', 'Hair Cut', 'Training'],
    clientsServed: 30,
    joinDate: '2019-03-20',
    schedule: 'Mon-Sat 9AM-7PM',
    notes: 'Team lead responsible for staff training and salon operations.',
  },
  '3': {
    id: '3',
    name: 'Emma Davis',
    role: 'Junior Stylist',
    phone: '+1 (555) 345-6789',
    email: 'emma@salon.com',
    status: 'inactive',
    gender: 'Female',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    specialties: ['Hair Cut', 'Styling'],
    clientsServed: 15,
    joinDate: '2023-01-10',
    schedule: 'Tue-Sat 10AM-6PM',
    notes: '',
  },
  '4': {
    id: '4',
    name: 'James Wilson',
    role: 'Manager',
    phone: '+1 (555) 456-7890',
    email: 'james@salon.com',
    status: 'active',
    gender: 'Male',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    specialties: ['Management', 'Facial', 'Manicure'],
    clientsServed: 38,
    joinDate: '2021-05-12',
    schedule: 'Mon-Sat 9AM-7PM',
    notes: 'Oversees premium services and VIP customer accounts.',
  },
}

const ROLE_BADGE_COLORS: Record<string, string> = {
  'CEO': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  'Manager': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'Senior Stylist': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
  'Junior Stylist': 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
  'Receptionist': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
}

export default function StaffProfilePage() {
  const params = useParams()
  const router = useRouter()
  const staffId = params.id as string
  const staff = MOCK_STAFF[staffId]

  if (!staff) {
    return (
      <div className="p-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Staff Member Not Found</h1>
          <Button onClick={() => router.back()} variant="outline">
            Go Back
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      {/* Header with Back Button */}
      <div className="mb-8 flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.back()}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button className="gap-2">
          <Edit className="h-4 w-4" />
          Edit Profile
        </Button>
      </div>

      {/* Main Profile Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <Card className="p-8 bg-card border border-border rounded-2xl shadow-lg">
            {/* Avatar */}
            <div className="flex justify-center mb-6">
              <div className="w-32 h-32 rounded-full overflow-hidden bg-primary/10 border-4 border-primary/20 flex items-center justify-center">
                <Image
                  src={staff.image || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
                  alt={staff.name}
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
            </div>

            {/* Name and Role */}
            <h1 className="text-2xl font-bold text-center text-foreground mb-2">{staff.name}</h1>
            <div className="flex justify-center mb-4">
              <Badge className={ROLE_BADGE_COLORS[staff.role] || 'bg-gray-100 text-gray-800'}>
                {staff.role}
              </Badge>
            </div>

            {/* Status */}
            <div className="flex justify-center mb-6">
              <Badge variant={staff.status === 'active' ? 'default' : 'secondary'}>
                {staff.status === 'active' ? 'Active' : 'Inactive'}
              </Badge>
            </div>

            {/* Contact Info */}
            <div className="space-y-3 border-t border-border/50 pt-6">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="text-sm font-medium text-foreground">{staff.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium text-foreground break-all">{staff.email}</p>
                </div>
              </div>
              {staff.gender && (
                <div>
                  <p className="text-xs text-muted-foreground">Gender</p>
                  <p className="text-sm font-medium text-foreground">{staff.gender}</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Details Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-6 bg-card border border-border rounded-xl">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Clients Served</p>
                  <p className="text-3xl font-bold text-foreground">{staff.clientsServed || 0}</p>
                </div>
                <Users className="h-8 w-8 text-primary/40" />
              </div>
            </Card>
            <Card className="p-6 bg-card border border-border rounded-xl">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Join Date</p>
                  <p className="text-lg font-bold text-foreground">{staff.joinDate ? new Date(staff.joinDate).toLocaleDateString() : 'N/A'}</p>
                </div>
                <Calendar className="h-8 w-8 text-primary/40" />
              </div>
            </Card>
          </div>

          {/* Schedule */}
          {staff.schedule && (
            <Card className="p-6 bg-card border border-border rounded-xl">
              <div className="flex items-start gap-4">
                <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-foreground mb-1">Work Schedule</h3>
                  <p className="text-sm text-muted-foreground">{staff.schedule}</p>
                </div>
              </div>
            </Card>
          )}

          {/* Specialties */}
          {staff.specialties && staff.specialties.length > 0 && (
            <Card className="p-6 bg-card border border-border rounded-xl">
              <h3 className="text-sm font-semibold text-foreground mb-3">Specialties</h3>
              <div className="flex flex-wrap gap-2">
                {staff.specialties.map((specialty) => (
                  <Badge key={specialty} variant="secondary" className="bg-primary/10 text-primary">
                    {specialty}
                  </Badge>
                ))}
              </div>
            </Card>
          )}

          {/* Notes */}
          {staff.notes && (
            <Card className="p-6 bg-card border border-border rounded-xl">
              <div className="flex items-start gap-4">
                <FileText className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-foreground mb-2">Notes</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{staff.notes}</p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

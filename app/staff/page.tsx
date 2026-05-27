'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Search, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { StaffTable, Staff } from '@/components/staff-table'
import { StaffModal } from '@/components/staff-modal'
import { DeleteDialog } from '@/components/delete-dialog'
import { StaffFormData } from '@/components/staff-form'
import { toast } from 'sonner'

const MOCK_STAFF: Staff[] = [
  {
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
    notes: 'Expert in color treatments',
  },
  {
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
    notes: 'Team lead and trainer',
  },
  {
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
  {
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
    notes: 'Oversees premium services',
  },
]

export default function StaffPage() {
  const router = useRouter()
  const [staff, setStaff] = useState<Staff[]>(MOCK_STAFF)
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedStaff, setSelectedStaff] = useState<Staff | undefined>()
  const [staffToDelete, setStaffToDelete] = useState<string | undefined>()
  const [isLoading, setIsLoading] = useState(false)

  const roles = Array.from(new Set(staff.map((s) => s.role))).sort()

  const filteredStaff = useMemo(() => {
    return staff.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesRole = !roleFilter || member.role === roleFilter
      return matchesSearch && matchesRole
    })
  }, [staff, searchTerm, roleFilter])

  const handleAddStaff = () => {
    setSelectedStaff(undefined)
    setIsModalOpen(true)
  }

  const handleEditStaff = (member: Staff) => {
    setSelectedStaff(member)
    setIsModalOpen(true)
  }

  const handleDeleteStaff = (id: string) => {
    setStaffToDelete(id)
    setIsDeleteDialogOpen(true)
  }

  const handleViewStaff = (member: Staff) => {
    router.push(`/staff/${member.id}`)
  }

  const handleSubmitForm = (data: StaffFormData) => {
    setIsLoading(true)
    setTimeout(() => {
      if (data.id) {
        setStaff((prev) =>
          prev.map((member) =>
            member.id === data.id
              ? { ...member, name: data.name, email: data.email, phone: data.phone, role: data.role }
              : member
          )
        )
        toast.success('Staff member updated successfully')
      } else {
        const newStaff: Staff = {
          id: Date.now().toString(),
          name: data.name,
          email: data.email,
          phone: data.phone,
          role: data.role,
          status: 'active',
        }
        setStaff((prev) => [...prev, newStaff])
        toast.success('Staff member added successfully')
      }
      setIsModalOpen(false)
      setIsLoading(false)
    }, 500)
  }

  const handleConfirmDelete = () => {
    if (staffToDelete) {
      setIsLoading(true)
      setTimeout(() => {
        setStaff((prev) => prev.filter((member) => member.id !== staffToDelete))
        toast.success('Staff member deleted successfully')
        setIsDeleteDialogOpen(false)
        setStaffToDelete(undefined)
        setIsLoading(false)
      }, 500)
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Staff</h1>
        <p className="text-muted-foreground mt-2">Manage your salon staff and their schedules</p>
      </div>

      {/* Filters and Actions */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-1">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Role Filter */}
          {roles.length > 0 && (
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by role" />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role} value={role}>
                    {role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        {/* Add Button */}
        <Button onClick={handleAddStaff} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Staff
        </Button>
      </div>

      {/* Staff Table */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <StaffTable staff={filteredStaff} onEdit={handleEditStaff} onDelete={handleDeleteStaff} onView={handleViewStaff} />
      </div>

      {/* Staff Modal */}
      <StaffModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmitForm}
        initialData={selectedStaff}
        isLoading={isLoading}
      />

      {/* Delete Dialog */}
      <DeleteDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Staff Member"
        description="Are you sure you want to delete this staff member? This action cannot be undone."
        isLoading={isLoading}
      />
    </div>
  )
}

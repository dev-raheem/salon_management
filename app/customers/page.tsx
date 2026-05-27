'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Search, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CustomersTable } from '@/components/customers-table'
import { CustomersModal } from '@/components/customers-modal'
import { DeleteDialog } from '@/components/delete-dialog'
import { CustomerFormData } from '@/components/customers-form'
import { toast } from 'sonner'

export interface Customer {
  id: string
  name: string
  phone: string
  email: string
  image?: string
  gender?: 'Male' | 'Female' | 'Other'
  visits: number
  totalSpent: number
  lastVisit: string
  services: string[]
  appointments?: Array<{ date: string; service: string; price: number }>
  notes?: string
}

const MOCK_CUSTOMERS: Customer[] = [
  {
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
  {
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
  {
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
  {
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
]

export default function CustomersPage() {
  const router = useRouter()
  const [customers, setCustomers] = useState<Customer[]>(MOCK_CUSTOMERS)
  const [searchTerm, setSearchTerm] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | undefined>()
  const [customerToDelete, setCustomerToDelete] = useState<string | undefined>()
  const [isLoading, setIsLoading] = useState(false)

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm)
    )
  }, [customers, searchTerm])

  const handleAddCustomer = () => {
    setSelectedCustomer(undefined)
    setIsModalOpen(true)
  }

  const handleEditCustomer = (customer: Customer) => {
    setSelectedCustomer(customer)
    setIsModalOpen(true)
  }

  const handleDeleteCustomer = (id: string) => {
    setCustomerToDelete(id)
    setIsDeleteDialogOpen(true)
  }

  const handleViewCustomer = (customer: Customer) => {
    router.push(`/customers/${customer.id}`)
  }

  const handleSubmitForm = (data: CustomerFormData) => {
    setIsLoading(true)
    setTimeout(() => {
      if (data.id) {
        setCustomers((prev) =>
          prev.map((customer) =>
            customer.id === data.id
              ? { ...customer, name: data.name, email: data.email, phone: data.phone }
              : customer
          )
        )
        toast.success('Customer updated successfully')
      } else {
        const newCustomer: Customer = {
          id: Date.now().toString(),
          name: data.name,
          email: data.email,
          phone: data.phone,
          visits: 0,
          totalSpent: 0,
          lastVisit: new Date().toISOString().split('T')[0],
          services: [],
        }
        setCustomers((prev) => [...prev, newCustomer])
        toast.success('Customer added successfully')
      }
      setIsModalOpen(false)
      setIsLoading(false)
    }, 500)
  }

  const handleConfirmDelete = () => {
    if (customerToDelete) {
      setIsLoading(true)
      setTimeout(() => {
        setCustomers((prev) => prev.filter((customer) => customer.id !== customerToDelete))
        toast.success('Customer deleted successfully')
        setIsDeleteDialogOpen(false)
        setCustomerToDelete(undefined)
        setIsLoading(false)
      }, 500)
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Customers</h1>
        <p className="text-muted-foreground mt-2">Manage your customer database and view their visit history</p>
      </div>

      {/* Filters and Actions */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, email or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <Button onClick={handleAddCustomer} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Customer
        </Button>
      </div>

      {/* Customers Table */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <CustomersTable
          customers={filteredCustomers}
          onEdit={handleEditCustomer}
          onDelete={handleDeleteCustomer}
          onView={handleViewCustomer}
        />
      </div>

      {/* Customers Modal */}
      <CustomersModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmitForm}
        initialData={selectedCustomer}
        isLoading={isLoading}
      />

      {/* Delete Dialog */}
      <DeleteDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Customer"
        description="Are you sure you want to delete this customer? This action cannot be undone."
        isLoading={isLoading}
      />
    </div>
  )
}

'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { RolesTable } from '@/components/roles-table'
import { RolesModal } from '@/components/roles-modal'
import { DeleteDialog } from '@/components/delete-dialog'
import { RoleFormData } from '@/components/roles-form'
import { toast } from 'sonner'

export interface Role {
  id: string
  name: string
  permissions: string[]
  staffCount?: number
}

const MOCK_ROLES: Role[] = [
  {
    id: '1',
    name: 'CEO',
    permissions: ['View Dashboard', 'Manage Appointments', 'Manage Customers', 'Manage Services', 'Manage Staff', 'Manage Payments', 'View Reports', 'Manage Roles', 'Manage Settings'],
    staffCount: 1,
  },
  {
    id: '2',
    name: 'Manager',
    permissions: ['View Dashboard', 'Manage Appointments', 'Manage Customers', 'Manage Services', 'Manage Staff', 'View Reports'],
    staffCount: 2,
  },
  {
    id: '3',
    name: 'Senior Stylist',
    permissions: ['View Dashboard', 'Manage Appointments', 'Manage Customers'],
    staffCount: 4,
  },
  {
    id: '4',
    name: 'Junior Stylist',
    permissions: ['View Dashboard', 'Manage Appointments'],
    staffCount: 3,
  },
  {
    id: '5',
    name: 'Receptionist',
    permissions: ['View Dashboard', 'Manage Appointments', 'Manage Customers'],
    staffCount: 2,
  },
]

export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>(MOCK_ROLES)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedRole, setSelectedRole] = useState<Role | undefined>()
  const [roleToDelete, setRoleToDelete] = useState<string | undefined>()
  const [isLoading, setIsLoading] = useState(false)

  const handleAddRole = () => {
    setSelectedRole(undefined)
    setIsModalOpen(true)
  }

  const handleEditRole = (role: Role) => {
    setSelectedRole(role)
    setIsModalOpen(true)
  }

  const handleDeleteRole = (id: string) => {
    setRoleToDelete(id)
    setIsDeleteDialogOpen(true)
  }

  const handleSubmitForm = (data: RoleFormData) => {
    setIsLoading(true)
    setTimeout(() => {
      if (data.id) {
        setRoles((prev) =>
          prev.map((role) =>
            role.id === data.id
              ? { ...role, name: data.name, permissions: data.permissions }
              : role
          )
        )
        toast.success('Role updated successfully')
      } else {
        const newRole: Role = {
          id: Date.now().toString(),
          name: data.name,
          permissions: data.permissions,
          staffCount: 0,
        }
        setRoles((prev) => [...prev, newRole])
        toast.success('Role created successfully')
      }
      setIsModalOpen(false)
      setIsLoading(false)
    }, 500)
  }

  const handleConfirmDelete = () => {
    if (roleToDelete) {
      setIsLoading(true)
      setTimeout(() => {
        setRoles((prev) => prev.filter((role) => role.id !== roleToDelete))
        toast.success('Role deleted successfully')
        setIsDeleteDialogOpen(false)
        setRoleToDelete(undefined)
        setIsLoading(false)
      }, 500)
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Roles</h1>
        <p className="text-muted-foreground mt-2">Manage salon roles and permissions</p>
      </div>

      {/* Actions */}
      <div className="mb-6 flex justify-end">
        <Button onClick={handleAddRole} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Role
        </Button>
      </div>

      {/* Roles Table */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <RolesTable roles={roles} onEdit={handleEditRole} onDelete={handleDeleteRole} />
      </div>

      {/* Roles Modal */}
      <RolesModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmitForm}
        initialData={selectedRole}
        isLoading={isLoading}
      />

      {/* Delete Dialog */}
      <DeleteDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Role"
        description="Are you sure you want to delete this role? This action cannot be undone."
        isLoading={isLoading}
      />
    </div>
  )
}

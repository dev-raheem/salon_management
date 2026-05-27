'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

export interface RoleFormData {
  id?: string
  name: string
  permissions: string[]
}

const AVAILABLE_PERMISSIONS = [
  'View Dashboard',
  'Manage Appointments',
  'Manage Customers',
  'Manage Services',
  'Manage Staff',
  'Manage Payments',
  'View Reports',
  'Manage Roles',
  'Manage Settings',
]

interface RolesFormProps {
  initialData?: RoleFormData
  onSubmit: (data: RoleFormData) => void
  onCancel: () => void
  isLoading: boolean
}

export function RolesForm({ initialData, onSubmit, onCancel, isLoading }: RolesFormProps) {
  const [formData, setFormData] = useState<RoleFormData>(
    initialData || { name: '', permissions: [] }
  )
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, name: e.target.value }))
    if (errors.name) setErrors((prev) => ({ ...prev, name: '' }))
  }

  const handlePermissionToggle = (permission: string) => {
    setFormData((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter((p) => p !== permission)
        : [...prev.permissions, permission],
    }))
    if (errors.permissions) setErrors((prev) => ({ ...prev, permissions: '' }))
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) {
      newErrors.name = 'Role name is required'
    }
    if (formData.permissions.length === 0) {
      newErrors.permissions = 'Select at least one permission'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Role Name */}
      <div>
        <Label htmlFor="name" className="text-sm font-semibold">
          Role Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="name"
          value={formData.name}
          onChange={handleNameChange}
          placeholder="e.g., Senior Stylist"
          className="mt-2"
        />
        {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
      </div>

      {/* Permissions */}
      <div>
        <Label className="text-sm font-semibold block mb-4">
          Permissions <span className="text-red-500">*</span>
        </Label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {AVAILABLE_PERMISSIONS.map((permission) => (
            <div key={permission} className="flex items-center space-x-2">
              <Checkbox
                id={permission}
                checked={formData.permissions.includes(permission)}
                onCheckedChange={() => handlePermissionToggle(permission)}
              />
              <Label htmlFor={permission} className="cursor-pointer font-normal">
                {permission}
              </Label>
            </div>
          ))}
        </div>
        {errors.permissions && (
          <p className="text-sm text-red-500 mt-2">{errors.permissions}</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2 pt-4 border-t">
        <Button variant="outline" onClick={onCancel} disabled={isLoading}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : 'Save Role'}
        </Button>
      </div>
    </form>
  )
}

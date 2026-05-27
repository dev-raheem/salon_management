'use client'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { RolesForm, RoleFormData } from '@/components/roles-form'

interface RolesModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: RoleFormData) => void
  initialData?: RoleFormData
  isLoading: boolean
}

export function RolesModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isLoading,
}: RolesModalProps) {
  const handleSubmit = (data: RoleFormData) => {
    onSubmit(data)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {initialData ? 'Edit Role' : 'Add New Role'}
          </DialogTitle>
          <DialogDescription>
            {initialData
              ? 'Update the role details and permissions'
              : 'Create a new role with specific permissions'}
          </DialogDescription>
        </DialogHeader>
        <RolesForm
          initialData={initialData}
          onSubmit={handleSubmit}
          onCancel={onClose}
          isLoading={isLoading}
        />
      </DialogContent>
    </Dialog>
  )
}

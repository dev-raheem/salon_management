'use client'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { StaffForm, StaffFormData } from './staff-form'

interface StaffModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: StaffFormData) => void
  initialData?: StaffFormData
  isLoading?: boolean
}

export function StaffModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isLoading = false,
}: StaffModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {initialData?.id ? 'Edit Staff Member' : 'Add New Staff Member'}
          </DialogTitle>
        </DialogHeader>
        <StaffForm
          initialData={initialData}
          onSubmit={onSubmit}
          onCancel={onClose}
          isLoading={isLoading}
        />
      </DialogContent>
    </Dialog>
  )
}

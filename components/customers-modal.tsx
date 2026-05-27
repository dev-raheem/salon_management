'use client'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { CustomersForm, CustomerFormData } from '@/components/customers-form'

interface CustomersModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: CustomerFormData) => void
  initialData?: CustomerFormData
  isLoading: boolean
}

export function CustomersModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isLoading,
}: CustomersModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {initialData ? 'Edit Customer' : 'Add New Customer'}
          </DialogTitle>
          <DialogDescription>
            {initialData
              ? 'Update customer information'
              : 'Add a new customer to your salon'}
          </DialogDescription>
        </DialogHeader>
        <CustomersForm
          initialData={initialData}
          onSubmit={onSubmit}
          onCancel={onClose}
          isLoading={isLoading}
        />
      </DialogContent>
    </Dialog>
  )
}

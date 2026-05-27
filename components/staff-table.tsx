import { useState } from 'react'
import { Trash2, Edit2, MoreVertical, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'

export interface Staff {
  id: string
  name: string
  role: string
  phone: string
  email: string
  status: 'active' | 'inactive'
  image?: string
  gender?: 'Male' | 'Female' | 'Other'
  specialties?: string[]
  clientsServed?: number
  joinDate?: string
  schedule?: string
  notes?: string
}

const ROLE_BADGE_COLORS: Record<string, string> = {
  'CEO': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  'Manager': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'Senior Stylist': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
  'Junior Stylist': 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
  'Senior Staff': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  'Receptionist': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
}

interface StaffTableProps {
  staff: Staff[]
  onEdit: (staff: Staff) => void
  onDelete: (id: string) => void
  onView?: (staff: Staff) => void
}

export function StaffTable({ staff, onEdit, onDelete, onView }: StaffTableProps) {
  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow>
            <TableHead className="w-12 font-semibold">Avatar</TableHead>
            <TableHead className="font-semibold">Name</TableHead>
            <TableHead className="font-semibold">Role</TableHead>
            <TableHead className="font-semibold">Phone</TableHead>
            <TableHead className="font-semibold">Email</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
            <TableHead className="text-right font-semibold">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {staff.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                No staff members found
              </TableCell>
            </TableRow>
          ) : (
            staff.map((member) => (
              <TableRow key={member.id} className="hover:bg-muted/30">
                <TableCell>
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {member.image ? (
                      <Image 
                        src={member.image} 
                        alt={member.name}
                        width={40}
                        height={40}
                        className="w-full h-full object-cover"
                        unoptimized
                      />
                    ) : (
                      <User className="w-5 h-5 text-primary" />
                    )}
                  </div>
                </TableCell>
                <TableCell className="font-medium cursor-pointer hover:text-primary transition-colors" onClick={() => onView?.(member)}>
                  {member.name}
                </TableCell>
                <TableCell>
                  <Badge className={ROLE_BADGE_COLORS[member.role] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'}>
                    {member.role}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{member.phone}</TableCell>
                <TableCell className="text-muted-foreground">{member.email}</TableCell>
                <TableCell>
                  <Badge variant={member.status === 'active' ? 'default' : 'secondary'}>
                    {member.status === 'active' ? 'Active' : 'Inactive'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEdit(member)} className="cursor-pointer">
                        <Edit2 className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onDelete(member.id)}
                        className="cursor-pointer text-red-600"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}

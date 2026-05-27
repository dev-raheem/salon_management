'use client'

import { Role } from '@/app/roles/page'
import { MoreHorizontal, Trash2, Edit2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'

interface RolesTableProps {
  roles: Role[]
  onEdit: (role: Role) => void
  onDelete: (id: string) => void
}

const ROLE_COLORS: Record<string, string> = {
  'CEO': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  'Manager': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'Senior Stylist': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
  'Junior Stylist': 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
  'Receptionist': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
}

export function RolesTable({ roles, onEdit, onDelete }: RolesTableProps) {
  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="font-semibold">Role Name</TableHead>
            <TableHead className="font-semibold">Permissions</TableHead>
            <TableHead className="font-semibold">Staff Count</TableHead>
            <TableHead className="text-right font-semibold">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {roles.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                No roles found
              </TableCell>
            </TableRow>
          ) : (
            roles.map((role) => (
              <TableRow key={role.id} className="hover:bg-muted/50 transition-colors">
                <TableCell className="font-medium">
                  <Badge className={ROLE_COLORS[role.name] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'}>
                    {role.name}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {role.permissions.slice(0, 2).map((perm) => (
                      <Badge key={perm} variant="outline" className="text-xs">
                        {perm.split('_').join(' ')}
                      </Badge>
                    ))}
                    {role.permissions.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{role.permissions.length - 2}
                      </Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {role.staffCount || 0}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        className="flex items-center gap-2 cursor-pointer"
                        onClick={() => onEdit(role)}
                      >
                        <Edit2 className="h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="flex items-center gap-2 cursor-pointer text-red-600 dark:text-red-400"
                        onClick={() => onDelete(role.id)}
                      >
                        <Trash2 className="h-4 w-4" />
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

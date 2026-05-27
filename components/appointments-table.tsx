import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'

interface Appointment {
  id: string
  client: string
  service: string
  time: string
  staff: string
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled'
}

const appointments: Appointment[] = [
  {
    id: '1',
    client: 'Sarah Johnson',
    service: 'Haircut & Style',
    time: '10:00 AM',
    staff: 'Emma Wilson',
    status: 'confirmed',
  },
  {
    id: '2',
    client: 'Michael Chen',
    service: 'Beard Trim',
    time: '10:30 AM',
    staff: 'Alex Rodriguez',
    status: 'confirmed',
  },
  {
    id: '3',
    client: 'Lisa Anderson',
    service: 'Hair Color',
    time: '11:00 AM',
    staff: 'Emma Wilson',
    status: 'pending',
  },
  {
    id: '4',
    client: 'James Smith',
    service: 'Full Grooming',
    time: '2:00 PM',
    staff: 'Alex Rodriguez',
    status: 'confirmed',
  },
  {
    id: '5',
    client: 'Emma Davis',
    service: 'Haircut & Color',
    time: '3:30 PM',
    staff: 'Emma Wilson',
    status: 'pending',
  },
]

const statusColors = {
  confirmed: 'bg-green-100 text-green-800',
  pending: 'bg-yellow-100 text-yellow-800',
  completed: 'bg-blue-100 text-blue-800',
  cancelled: 'bg-red-100 text-red-800',
}

export function AppointmentsTable() {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            <TableHead className="text-foreground font-semibold">Client</TableHead>
            <TableHead className="text-foreground font-semibold">Service</TableHead>
            <TableHead className="text-foreground font-semibold">Time</TableHead>
            <TableHead className="text-foreground font-semibold">Staff</TableHead>
            <TableHead className="text-foreground font-semibold">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {appointments.map((appointment) => (
            <TableRow key={appointment.id} className="border-border hover:bg-muted/50">
              <TableCell className="text-foreground font-medium">{appointment.client}</TableCell>
              <TableCell className="text-muted-foreground">{appointment.service}</TableCell>
              <TableCell className="text-muted-foreground">{appointment.time}</TableCell>
              <TableCell className="text-muted-foreground">{appointment.staff}</TableCell>
              <TableCell>
                <Badge className={`capitalize ${statusColors[appointment.status]}`}>
                  {appointment.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

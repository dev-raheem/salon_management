import { StatsCards } from '@/components/stats-cards'
import { AppointmentsTable } from '@/components/appointments-table'
import { ActivityPanel } from '@/components/activity-panel'

export const metadata = {
  title: 'Dashboard - SalonPro',
}

export default function DashboardPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Welcome back to your salon management system</p>
      </div>

      <div className="mb-8">
        <StatsCards />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card rounded-lg border border-border p-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">Upcoming Appointments</h2>
          <AppointmentsTable />
        </div>
        <ActivityPanel />
      </div>
    </div>
  )
}

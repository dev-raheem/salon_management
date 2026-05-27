import { Card } from '@/components/ui/card'
import { CheckCircle, Clock, AlertCircle, TrendingUp } from 'lucide-react'

interface Activity {
  id: string
  type: 'completed' | 'pending' | 'alert' | 'milestone'
  title: string
  description: string
  time: string
  icon: React.ReactNode
}

const activities: Activity[] = [
  {
    id: '1',
    type: 'completed',
    title: 'Appointment Completed',
    description: 'Sarah Johnson - Haircut & Style',
    time: '2 hours ago',
    icon: <CheckCircle className="text-green-500" size={20} />,
  },
  {
    id: '2',
    type: 'pending',
    title: 'New Booking',
    description: 'Michael Chen scheduled for 10:30 AM',
    time: '45 minutes ago',
    icon: <Clock className="text-blue-500" size={20} />,
  },
  {
    id: '3',
    type: 'alert',
    title: 'Low Inventory Alert',
    description: 'Hair dye stock running low',
    time: '1 hour ago',
    icon: <AlertCircle className="text-orange-500" size={20} />,
  },
  {
    id: '4',
    type: 'milestone',
    title: 'Monthly Target Reached',
    description: '100+ appointments this month',
    time: '3 hours ago',
    icon: <TrendingUp className="text-emerald-500" size={20} />,
  },
]

export function ActivityPanel() {
  return (
    <Card className="p-6 bg-card border border-border h-full">
      <h2 className="text-lg font-semibold text-foreground mb-6">Recent Activity</h2>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex gap-3 pb-4 border-b border-border last:border-b-0">
            <div className="flex-shrink-0 mt-1">
              {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{activity.title}</p>
              <p className="text-xs text-muted-foreground truncate">{activity.description}</p>
              <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

import { TrendingUp, Users, Calendar, DollarSign } from 'lucide-react'
import { Card } from '@/components/ui/card'

interface StatCard {
  icon: React.ReactNode
  label: string
  value: string
  change: string
  changeColor: string
}

const stats: StatCard[] = [
  {
    icon: <Calendar className="text-blue-500" size={24} />,
    label: 'Appointments Today',
    value: '12',
    change: '+2 from yesterday',
    changeColor: 'text-green-600',
  },
  {
    icon: <Users className="text-purple-500" size={24} />,
    label: 'Total Clients',
    value: '342',
    change: '+12 this month',
    changeColor: 'text-green-600',
  },
  {
    icon: <DollarSign className="text-emerald-500" size={24} />,
    label: 'Revenue Today',
    value: '$1,240',
    change: '+8% from last week',
    changeColor: 'text-green-600',
  },
  {
    icon: <TrendingUp className="text-orange-500" size={24} />,
    label: 'Booking Rate',
    value: '87%',
    change: '+5% improvement',
    changeColor: 'text-green-600',
  },
]

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="p-8 bg-card border border-border rounded-2xl hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            </div>
            <div className="p-3 rounded-full bg-muted/50">
              {stat.icon}
            </div>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-foreground mb-3">{stat.value}</h3>
            <p className={`text-sm font-medium ${stat.changeColor}`}>{stat.change}</p>
          </div>
        </Card>
      ))}
    </div>
  )
}

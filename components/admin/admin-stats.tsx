import { Card, CardContent } from "@/components/ui/card"
import { CalendarDays, Clock, DollarSign, Users } from "lucide-react"

interface AdminStatsProps {
  todayCount: number
  pendingCount: number
  todayRevenue: number
  totalAppointments: number
}

export function AdminStats({ todayCount, pendingCount, todayRevenue, totalAppointments }: AdminStatsProps) {
  const stats = [
    {
      label: "Citas Hoy",
      value: todayCount,
      icon: CalendarDays,
      color: "text-brass",
      bgColor: "bg-brass/10",
    },
    {
      label: "Pendientes",
      value: pendingCount,
      icon: Clock,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
    },
    {
      label: "Ingresos Hoy",
      value: `$${todayRevenue}`,
      icon: DollarSign,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      label: "Total Citas",
      value: totalAppointments,
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat) => (
        <Card key={stat.label} className="bg-card border-brass/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full ${stat.bgColor} flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
                <p className={`text-xl font-serif ${stat.color}`}>{stat.value}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

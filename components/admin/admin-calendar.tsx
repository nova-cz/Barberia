"use client"

import { useState } from "react"
import type { Appointment, Service } from "./admin-dashboard"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ChevronLeft, ChevronRight, MoreVertical, Phone, Check, X, Clock, Trash2 } from "lucide-react"

interface AdminCalendarProps {
  appointments: Appointment[]
  services: Service[]
  onUpdateStatus: (id: string, status: Appointment["status"]) => void
  onDelete: (id: string) => void
}

export function AdminCalendar({ appointments, onUpdateStatus, onDelete }: AdminCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())

  // Get week dates
  const getWeekDates = (date: Date) => {
    const start = new Date(date)
    start.setDate(start.getDate() - start.getDay() + 1) // Monday

    const dates = []
    for (let i = 0; i < 7; i++) {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      dates.push(d)
    }
    return dates
  }

  const weekDates = getWeekDates(currentDate)

  const navigateWeek = (direction: number) => {
    const newDate = new Date(currentDate)
    newDate.setDate(newDate.getDate() + direction * 7)
    setCurrentDate(newDate)
  }

  const getAppointmentsForDate = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0]
    return appointments.filter((a) => a.appointment_date === dateStr)
  }

  const getStatusColor = (status: Appointment["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/20 text-yellow-500 border-yellow-500/50"
      case "confirmed":
        return "bg-green-500/20 text-green-500 border-green-500/50"
      case "completed":
        return "bg-blue-500/20 text-blue-500 border-blue-500/50"
      case "cancelled":
        return "bg-red-500/20 text-red-500 border-red-500/50"
      default:
        return "bg-gray-500/20 text-gray-500"
    }
  }

  const getStatusLabel = (status: Appointment["status"]) => {
    switch (status) {
      case "pending":
        return "Pendiente"
      case "confirmed":
        return "Confirmada"
      case "completed":
        return "Completada"
      case "cancelled":
        return "Cancelada"
      default:
        return status
    }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("es-MX", { weekday: "short", day: "numeric" })
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  return (
    <Card className="bg-card border-brass/20">
      <CardHeader className="border-b border-brass/20">
        <div className="flex items-center justify-between">
          <CardTitle className="font-serif text-foreground">Calendario de Citas</CardTitle>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigateWeek(-1)}
              className="border-brass/30 text-muted-foreground hover:text-brass hover:border-brass"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm text-muted-foreground font-serif px-4">
              {weekDates[0].toLocaleDateString("es-MX", { month: "long", year: "numeric" })}
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigateWeek(1)}
              className="border-brass/30 text-muted-foreground hover:text-brass hover:border-brass"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {/* Week Header */}
        <div className="grid grid-cols-7 border-b border-brass/20">
          {weekDates.map((date, i) => (
            <div
              key={i}
              className={`p-3 text-center border-r border-brass/10 last:border-r-0 ${
                isToday(date) ? "bg-brass/10" : ""
              } ${date.getDay() === 0 ? "text-muted-foreground/50" : ""}`}
            >
              <p className="text-xs text-muted-foreground uppercase">{formatDate(date).split(" ")[0]}</p>
              <p className={`text-lg font-serif ${isToday(date) ? "text-brass" : "text-foreground"}`}>
                {date.getDate()}
              </p>
            </div>
          ))}
        </div>

        {/* Week Body */}
        <div className="grid grid-cols-7 min-h-[400px]">
          {weekDates.map((date, i) => {
            const dayAppointments = getAppointmentsForDate(date)
            return (
              <div
                key={i}
                className={`border-r border-brass/10 last:border-r-0 p-2 ${
                  isToday(date) ? "bg-brass/5" : ""
                } ${date.getDay() === 0 ? "bg-muted/30" : ""}`}
              >
                <div className="space-y-2">
                  {dayAppointments.map((apt) => (
                    <div
                      key={apt.id}
                      className={`p-2 rounded border text-xs ${getStatusColor(apt.status)} cursor-pointer hover:opacity-80 transition-opacity`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{apt.appointment_time}</span>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-5 w-5">
                              <MoreVertical className="w-3 h-3" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-card border-brass/20">
                            <DropdownMenuItem
                              onClick={() => onUpdateStatus(apt.id, "confirmed")}
                              className="text-green-500"
                            >
                              <Check className="w-4 h-4 mr-2" />
                              Confirmar
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => onUpdateStatus(apt.id, "completed")}
                              className="text-blue-500"
                            >
                              <Clock className="w-4 h-4 mr-2" />
                              Completar
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => onUpdateStatus(apt.id, "cancelled")}
                              className="text-red-500"
                            >
                              <X className="w-4 h-4 mr-2" />
                              Cancelar
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onDelete(apt.id)} className="text-red-500">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Eliminar
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      <p className="font-medium truncate">{apt.client_name}</p>
                      <p className="text-[10px] opacity-75 truncate">{apt.services?.name}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Phone className="w-3 h-3" />
                        <span className="truncate">{apt.client_phone}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div className="p-4 border-t border-brass/20 flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Badge className="bg-yellow-500/20 text-yellow-500 border-yellow-500/50">Pendiente</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-green-500/20 text-green-500 border-green-500/50">Confirmada</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-blue-500/20 text-blue-500 border-blue-500/50">Completada</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-red-500/20 text-red-500 border-red-500/50">Cancelada</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

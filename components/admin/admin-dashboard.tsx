"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { AdminSidebar } from "./admin-sidebar"
import { AdminCalendar } from "./admin-calendar"
import { AdminStats } from "./admin-stats"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface Appointment {
  id: string
  service_id: string
  client_name: string
  client_phone: string
  client_email: string | null
  appointment_date: string
  appointment_time: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  notes: string | null
  created_at: string
  services?: {
    name: string
    price: number
    duration_minutes: number
  }
}

export interface Service {
  id: string
  name: string
  price: number
  duration_minutes: number
}

export function AdminDashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    const supabase = createClient()

    const [appointmentsResult, servicesResult] = await Promise.all([
      supabase
        .from("appointments")
        .select(
          `
          *,
          services (name, price, duration_minutes)
        `,
        )
        .order("appointment_date", { ascending: true })
        .order("appointment_time", { ascending: true }),
      supabase.from("services").select("*"),
    ])

    if (appointmentsResult.data) {
      setAppointments(appointmentsResult.data)
    }
    if (servicesResult.data) {
      setServices(servicesResult.data)
    }
    setIsLoading(false)
  }

  async function updateAppointmentStatus(id: string, status: Appointment["status"]) {
    const supabase = createClient()
    const { error } = await supabase.from("appointments").update({ status }).eq("id", id)

    if (!error) {
      setAppointments((prev) => prev.map((apt) => (apt.id === id ? { ...apt, status } : apt)))
    }
  }

  async function deleteAppointment(id: string) {
    const supabase = createClient()
    const { error } = await supabase.from("appointments").delete().eq("id", id)

    if (!error) {
      setAppointments((prev) => prev.filter((apt) => apt.id !== id))
    }
  }

  // Calculate stats
  const today = new Date().toISOString().split("T")[0]
  const todayAppointments = appointments.filter((a) => a.appointment_date === today)
  const pendingCount = appointments.filter((a) => a.status === "pending").length
  const todayRevenue = todayAppointments
    .filter((a) => a.status === "confirmed" || a.status === "completed")
    .reduce((sum, a) => sum + (a.services?.price || 0), 0)

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-brass font-serif text-xl">Cargando...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile sidebar toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 md:hidden text-brass"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <Menu className="w-6 h-6" />
      </Button>

      {/* Sidebar */}
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        todayCount={todayAppointments.length}
        pendingCount={pendingCount}
        todayRevenue={todayRevenue}
      />

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-serif text-2xl md:text-3xl text-foreground mb-6 mt-12 md:mt-0">Panel de Control</h1>

          {/* Stats Cards */}
          <AdminStats
            todayCount={todayAppointments.length}
            pendingCount={pendingCount}
            todayRevenue={todayRevenue}
            totalAppointments={appointments.length}
          />

          {/* Calendar */}
          <AdminCalendar
            appointments={appointments}
            services={services}
            onUpdateStatus={updateAppointmentStatus}
            onDelete={deleteAppointment}
          />
        </div>
      </main>
    </div>
  )
}

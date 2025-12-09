"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Scissors, LayoutDashboard, CalendarDays, LogOut, X, DollarSign, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AdminSidebarProps {
  isOpen: boolean
  onClose: () => void
  todayCount: number
  pendingCount: number
  todayRevenue: number
}

export function AdminSidebar({ isOpen, onClose, todayCount, pendingCount, todayRevenue }: AdminSidebarProps) {
  const router = useRouter()

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/admin/login")
    router.refresh()
  }

  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onClose} />}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-card border-r border-brass/20 z-50 transform transition-transform md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-brass/20 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full border-2 border-brass flex items-center justify-center">
                <Scissors className="w-5 h-5 text-brass" />
              </div>
              <span className="font-serif text-lg text-foreground">BARBUTI</span>
            </Link>
            <Button variant="ghost" size="icon" className="md:hidden" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            <Link
              href="/admin"
              className="flex items-center gap-3 px-4 py-3 rounded-lg bg-brass/10 text-brass font-serif"
            >
              <LayoutDashboard className="w-5 h-5" />
              Dashboard
            </Link>
          </nav>

          {/* Quick Stats */}
          <div className="p-4 border-t border-brass/20 space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <CalendarDays className="w-4 h-4 text-brass" />
              <span className="text-muted-foreground">Hoy:</span>
              <span className="text-foreground font-medium">{todayCount} citas</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Clock className="w-4 h-4 text-yellow-500" />
              <span className="text-muted-foreground">Pendientes:</span>
              <span className="text-yellow-500 font-medium">{pendingCount}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <DollarSign className="w-4 h-4 text-green-500" />
              <span className="text-muted-foreground">Ingresos hoy:</span>
              <span className="text-green-500 font-medium">${todayRevenue}</span>
            </div>
          </div>

          {/* Logout */}
          <div className="p-4 border-t border-brass/20">
            <Button
              variant="ghost"
              className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-muted"
              onClick={handleLogout}
            >
              <LogOut className="w-5 h-5 mr-3" />
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </aside>
    </>
  )
}

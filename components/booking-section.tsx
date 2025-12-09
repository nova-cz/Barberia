"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Scissors, CalendarDays, User, CheckCircle, MessageCircle } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

interface Service {
  id: string
  name: string
  description: string
  price: number
  duration_minutes: number
}

const timeSlots = [
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
]

export function BookingSection() {
  const [step, setStep] = useState(1)
  const [services, setServices] = useState<Service[]>([])
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [clientName, setClientName] = useState("")
  const [clientPhone, setClientPhone] = useState("")
  const [clientEmail, setClientEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [bookingComplete, setBookingComplete] = useState(false)

  useEffect(() => {
    async function fetchServices() {
      const supabase = createClient()
      const { data } = await supabase.from("services").select("*").order("price", { ascending: true })

      if (data) {
        setServices(data)
      }
    }
    fetchServices()
  }, [])

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service)
    setStep(2)
  }

  const handleDateTimeConfirm = () => {
    if (selectedDate && selectedTime) {
      setStep(3)
    }
  }

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedService || !selectedDate || !selectedTime) return

    setIsLoading(true)

    const supabase = createClient()
    const { error } = await supabase.from("appointments").insert({
      service_id: selectedService.id,
      client_name: clientName,
      client_phone: clientPhone,
      client_email: clientEmail || null,
      appointment_date: selectedDate.toISOString().split("T")[0],
      appointment_time: selectedTime,
      status: "pending",
    })

    setIsLoading(false)

    if (!error) {
      setBookingComplete(true)
      setStep(4)
    }
  }

  const generateWhatsAppLink = () => {
    if (!selectedService || !selectedDate || !selectedTime) return "#"

    const formattedDate = selectedDate.toLocaleDateString("es-MX", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })

    const message = encodeURIComponent(
      `¡Hola! Quiero confirmar mi cita:\n\n` +
        `*Servicio:* ${selectedService.name}\n` +
        `*Fecha:* ${formattedDate}\n` +
        `*Hora:* ${selectedTime}\n` +
        `*Nombre:* ${clientName}\n` +
        `*Teléfono:* ${clientPhone}\n\n` +
        `¡Gracias!`,
    )

    return `https://wa.me/527771234567?text=${message}`
  }

  const resetBooking = () => {
    setStep(1)
    setSelectedService(null)
    setSelectedDate(undefined)
    setSelectedTime(null)
    setClientName("")
    setClientPhone("")
    setClientEmail("")
    setBookingComplete(false)
  }

  return (
    <section id="reservar" className="py-24 bg-card relative">
      {/* Texture */}
      <div className="absolute inset-0 opacity-[0.02] bg-[url('/leather-texture-dark.jpg')] bg-repeat" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-brass/50" />
            <div className="w-3 h-3 rotate-45 border border-brass" />
            <div className="h-px w-12 bg-brass/50" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-4 tracking-wide">
            El <span className="text-brass">Ritual</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Reserva tu lugar. Selecciona tu servicio y horario.</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 md:gap-4 mb-12">
          {[
            { num: 1, icon: Scissors, label: "Servicio" },
            { num: 2, icon: CalendarDays, label: "Fecha" },
            { num: 3, icon: User, label: "Datos" },
            { num: 4, icon: CheckCircle, label: "Confirmar" },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                  step >= s.num
                    ? "bg-brass border-brass text-background"
                    : "border-muted-foreground/30 text-muted-foreground"
                }`}
              >
                <s.icon className="w-5 h-5" />
              </div>
              <span
                className={`hidden sm:block ml-2 font-serif text-sm ${step >= s.num ? "text-brass" : "text-muted-foreground"}`}
              >
                {s.label}
              </span>
              {i < 3 && (
                <div className={`w-8 md:w-16 h-px mx-2 ${step > s.num ? "bg-brass" : "bg-muted-foreground/30"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Services */}
        {step === 1 && (
          <div className="grid sm:grid-cols-2 gap-4">
            {services.map((service) => (
              <Card
                key={service.id}
                className="bg-background border-brass/20 hover:border-brass/50 transition-colors cursor-pointer group"
                onClick={() => handleServiceSelect(service)}
              >
                <CardHeader>
                  <CardTitle className="font-serif text-foreground group-hover:text-brass transition-colors flex items-center justify-between">
                    {service.name}
                    <span className="text-brass">${service.price}</span>
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Duración: {service.duration_minutes} min</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Step 2: Date & Time */}
        {step === 2 && (
          <Card className="bg-background border-brass/20">
            <CardHeader>
              <CardTitle className="font-serif text-foreground">Selecciona el Momento</CardTitle>
              <CardDescription>
                {selectedService?.name} - ${selectedService?.price}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Calendar */}
                <div className="flex justify-center">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => {
                      const today = new Date()
                      today.setHours(0, 0, 0, 0)
                      return date < today || date.getDay() === 0
                    }}
                    className="rounded-md border border-brass/20 bg-card"
                  />
                </div>

                {/* Time Slots */}
                <div className="flex-1">
                  <h4 className="font-serif text-foreground mb-4">Horarios Disponibles</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 px-3 text-sm rounded border transition-colors ${
                          selectedTime === time
                            ? "bg-brass text-background border-brass"
                            : "border-brass/30 text-muted-foreground hover:border-brass hover:text-brass"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 justify-end">
                <Button
                  variant="outline"
                  onClick={() => setStep(1)}
                  className="border-brass/30 text-muted-foreground hover:border-brass hover:text-brass"
                >
                  Atrás
                </Button>
                <Button
                  onClick={handleDateTimeConfirm}
                  disabled={!selectedDate || !selectedTime}
                  className="bg-brass hover:bg-brass/90 text-background font-serif"
                >
                  Continuar
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Client Info */}
        {step === 3 && (
          <Card className="bg-background border-brass/20">
            <CardHeader>
              <CardTitle className="font-serif text-foreground">Tus Datos</CardTitle>
              <CardDescription>
                {selectedService?.name} - {selectedDate?.toLocaleDateString("es-MX")} a las {selectedTime}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground">
                    Nombre Completo *
                  </Label>
                  <Input
                    id="name"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    required
                    className="bg-card border-brass/30 focus:border-brass"
                    placeholder="Tu nombre"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-foreground">
                    Teléfono (WhatsApp) *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    required
                    className="bg-card border-brass/30 focus:border-brass"
                    placeholder="Tu número de WhatsApp"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground">
                    Email (Opcional)
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="bg-card border-brass/30 focus:border-brass"
                    placeholder="tu@email.com"
                  />
                </div>

                <div className="flex gap-4 justify-end pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(2)}
                    className="border-brass/30 text-muted-foreground hover:border-brass hover:text-brass"
                  >
                    Atrás
                  </Button>
                  <Button
                    type="submit"
                    disabled={isLoading || !clientName || !clientPhone}
                    className="bg-brass hover:bg-brass/90 text-background font-serif"
                  >
                    {isLoading ? "Guardando..." : "Reservar"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Confirmation */}
        {step === 4 && bookingComplete && (
          <Card className="bg-background border-brass/20 text-center">
            <CardHeader>
              <div className="mx-auto mb-4 w-20 h-20 rounded-full border-2 border-brass flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-brass" />
              </div>
              <CardTitle className="font-serif text-2xl text-foreground">Tu Cita Está Pendiente</CardTitle>
              <CardDescription className="text-lg">Envía este mensaje al barbero para confirmar</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-card p-4 rounded-lg border border-brass/20 text-left">
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Servicio:</strong> {selectedService?.name}
                </p>
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Fecha:</strong>{" "}
                  {selectedDate?.toLocaleDateString("es-MX", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Hora:</strong> {selectedTime}
                </p>
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Precio:</strong> ${selectedService?.price}
                </p>
              </div>

              <Button asChild size="lg" className="bg-green-600 hover:bg-green-700 text-white font-serif text-lg px-8">
                <a href={generateWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Confirmar vía WhatsApp
                </a>
              </Button>

              <Button variant="ghost" onClick={resetBooking} className="text-muted-foreground hover:text-brass">
                Hacer otra reserva
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  )
}

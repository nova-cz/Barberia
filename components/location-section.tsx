import { MapPin, Clock, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export function LocationSection() {
  const googleMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Avenida+3+sur+12322+Local+7+Segunda+ampliacion+Guadalupe+Hidalgo+72490+Puebla"

  return (
    <section id="ubicacion" className="py-24 bg-background relative">
      {/* Subtle texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23b8860b' fillOpacity='1' fillRule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-brass/50" />
            <div className="w-3 h-3 rotate-45 border border-brass" />
            <div className="h-px w-12 bg-brass/50" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-4 tracking-wide">
            El <span className="text-brass">Santuario</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Info Column */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full border border-brass/50 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-brass" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-foreground mb-2">Ubicación</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Avenida 3 sur 12322 Local 7, Segunda ampliación, Guadalupe Hidalgo, 72490 Puebla, Pue.
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full border border-brass/50 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-brass" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-foreground mb-2">Horarios</h3>
                <p className="text-muted-foreground">Lunes a Sábado: 10:00 AM - 8:00 PM</p>
                <p className="text-muted-foreground/80 text-sm mt-1">Domingo: Cerrado</p>
              </div>
            </div>

            {/* Button */}
            <Button
              asChild
              variant="outline"
              className="border-brass/50 text-brass hover:bg-brass/10 font-serif tracking-wide bg-transparent"
            >
              <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Abrir en Google Maps
              </a>
            </Button>
          </div>

          {/* Map Column */}
          <div className="relative aspect-video md:aspect-auto md:h-full min-h-[300px] rounded-lg overflow-hidden border-2 border-brass/30">
            {/* Ornamental corners */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-brass z-10" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-brass z-10" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-brass z-10" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-brass z-10" />

            {/* Dark styled map placeholder */}
            <div className="w-full h-full bg-card relative">
              <img
                src="/dark-map-style-city-streets-minimal.jpg"
                alt="Mapa de ubicación"
                className="w-full h-full object-cover grayscale brightness-50"
              />
              {/* Map pin marker */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
                <div className="relative">
                  <MapPin className="w-10 h-10 text-brass drop-shadow-lg" />
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-brass/50 animate-ping" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Crown } from "lucide-react"

export function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/dark-atmospheric-barbershop-interior-moody-lightin.jpg')] bg-cover bg-center">
        <div className="absolute inset-0 bg-background/85" />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23b8860b' fillOpacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Ornamental Top */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-brass" />
          <Crown className="w-8 h-8 text-brass" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-brass" />
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl text-foreground mb-6 leading-tight tracking-wide">
          <span className="text-brass">Cortes</span> Legendarios.
          <br />
          Estilo <span className="text-foreground">Inmortal</span>.
        </h1>

        <p className="text-muted-foreground text-lg md:text-xl mb-10 max-w-2xl mx-auto font-sans">
          Donde la tradición ancestral se encuentra con la precisión moderna. Cada corte es un ritual, cada cliente un
          caballero.
        </p>

        {/* Ornamental Divider */}
        <div className="flex items-center justify-center gap-2 mb-10">
          <div className="h-px w-24 bg-brass/50" />
          <div className="w-2 h-2 rotate-45 bg-brass" />
          <div className="h-px w-24 bg-brass/50" />
        </div>

        <Button
          asChild
          size="lg"
          className="bg-brass hover:bg-brass/90 text-background font-serif text-lg px-10 py-6 tracking-wider border border-brass/50 shadow-lg shadow-brass/20"
        >
          <Link href="#reservar">Reservar</Link>
        </Button>
      </div>

      {/* Bottom Ornament */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-muted-foreground text-sm font-serif">Descubre más</span>
          <div className="w-px h-8 bg-gradient-to-b from-brass to-transparent" />
        </div>
      </div>
    </section>
  )
}

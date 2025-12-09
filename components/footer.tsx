import Link from "next/link"
import { Scissors } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 bg-background border-t border-brass/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full border border-brass flex items-center justify-center">
              <Scissors className="w-4 h-4 text-brass" />
            </div>
            <span className="font-serif text-lg text-foreground">BARBUTI</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm">
            <Link href="#inicio" className="text-muted-foreground hover:text-brass transition-colors font-serif">
              Inicio
            </Link>
            <Link href="#el-arte" className="text-muted-foreground hover:text-brass transition-colors font-serif">
              El Arte
            </Link>
            <Link href="#ubicacion" className="text-muted-foreground hover:text-brass transition-colors font-serif">
              Ubicación
            </Link>
            <Link
              href="/admin"
              className="text-muted-foreground/50 hover:text-brass transition-colors font-serif text-xs"
            >
              Admin
            </Link>
          </div>

          {/* Copyright */}
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Barbuti. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

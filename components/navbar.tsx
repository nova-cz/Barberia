"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Scissors } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-brass/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full border-2 border-brass flex items-center justify-center">
              <Scissors className="w-5 h-5 text-brass" />
            </div>
            <span className="font-serif text-xl text-foreground tracking-wider">BARBUTI</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="#inicio"
              className="font-serif text-sm text-muted-foreground hover:text-brass transition-colors tracking-wide"
            >
              Inicio
            </Link>
            <Link
              href="#el-arte"
              className="font-serif text-sm text-muted-foreground hover:text-brass transition-colors tracking-wide"
            >
              El Arte
            </Link>
            <Link
              href="#ubicacion"
              className="font-serif text-sm text-muted-foreground hover:text-brass transition-colors tracking-wide"
            >
              Ubicación
            </Link>
            <Button asChild className="bg-brass hover:bg-brass/90 text-background font-serif tracking-wide">
              <Link href="#reservar">Reservar</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-brass/20">
          <div className="px-4 py-4 space-y-3">
            <Link
              href="#inicio"
              className="block font-serif text-muted-foreground hover:text-brass transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Inicio
            </Link>
            <Link
              href="#el-arte"
              className="block font-serif text-muted-foreground hover:text-brass transition-colors"
              onClick={() => setIsOpen(false)}
            >
              El Arte
            </Link>
            <Link
              href="#ubicacion"
              className="block font-serif text-muted-foreground hover:text-brass transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Ubicación
            </Link>
            <Button asChild className="w-full bg-brass hover:bg-brass/90 text-background font-serif">
              <Link href="#reservar" onClick={() => setIsOpen(false)}>
                Reservar
              </Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}

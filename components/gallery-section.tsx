"use client"

import { useState } from "react"
import { Scissors } from "lucide-react"

const galleryImages = [
  {
    src: "/classic-gentleman-haircut-barbershop.jpg",
    alt: "Corte Clásico",
  },
  {
    src: "/beard-trim-gentleman-barbershop.jpg",
    alt: "Diseño de Barba",
  },
  {
    src: "/fade-haircut-modern-barbershop.jpg",
    alt: "Fade Moderno",
  },
  {
    src: "/straight-razor-shave-barbershop.jpg",
    alt: "Afeitado Clásico",
  },
  {
    src: "/pompadour-hairstyle-gentleman.jpg",
    alt: "Pompadour",
  },
  {
    src: "/slicked-back-hair-gentleman-barbershop.jpg",
    alt: "Estilo Clásico",
  },
]

export function GallerySection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="el-arte" className="py-24 bg-card relative">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.02] bg-[url('/damask-pattern-dark.jpg')] bg-repeat" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-brass/50" />
            <div className="w-3 h-3 rotate-45 border border-brass" />
            <div className="h-px w-12 bg-brass/50" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-4 tracking-wide">
            Nuestros <span className="text-brass">Caballeros</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Cada corte cuenta una historia. Cada cliente es una obra maestra.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative aspect-[3/4] overflow-hidden group cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Ornamental Frame */}
              <div className="absolute inset-0 border-2 border-brass/30 z-10 pointer-events-none">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-brass" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-brass" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-brass" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-brass" />
              </div>

              {/* Image */}
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-50"
              />

              {/* Hover Overlay */}
              <div
                className={`absolute inset-0 flex items-center justify-center bg-background/60 transition-opacity duration-300 ${hoveredIndex === index ? "opacity-100" : "opacity-0"}`}
              >
                <div className="text-center">
                  <Scissors className="w-10 h-10 text-brass mx-auto mb-2" />
                  <span className="font-serif text-foreground text-lg">{image.alt}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

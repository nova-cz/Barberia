import type React from "react"
import type { Metadata } from "next"
import { Inter, Cinzel } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel" })

export const metadata: Metadata = {
  title: "Barbuti | Cortes Legendarios. Estilo Inmortal.",
  description:
    "Barbuti - Barbería de estilo neo-gótico industrial. Donde la tradición ancestral se encuentra con la precisión moderna. Reserva tu cita hoy.",
  keywords: ["barbuti", "barbería", "cortes de cabello", "afeitado", "Puebla", "barba"],
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark scroll-smooth">
      <body className={`${inter.variable} ${cinzel.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

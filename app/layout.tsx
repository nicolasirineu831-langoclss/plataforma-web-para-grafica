import type { Metadata, Viewport } from "next"
import { DM_Serif_Display, Geist } from "next/font/google"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })
const dmSerif = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-dm-serif" })

export const metadata: Metadata = {
  title: "Oficina Gráfica — Impressão que dá forma às ideias",
  description: "Impressão digital e offset, acabamento especial e identidade impressa para marcas e pessoas.",
}

export const viewport: Viewport = {
  themeColor: "#f7f5f0",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className="bg-background">
      <body className={`${geist.variable} ${dmSerif.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}

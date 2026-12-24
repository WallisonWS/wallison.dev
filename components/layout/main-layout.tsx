"use client"

import type React from "react"
import { Navbar } from "@/components/navigation/navbar"
import { Footer } from "@/components/layout/footer"
import { ScrollToTop } from "@/components/ui/scroll-to-top"
import ThreeBackground from "@/components/portfolio/three-background"
import { ThemeProvider } from "@/components/theme-provider"

interface MainLayoutProps {
  children: React.ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      forcedTheme="dark"
      disableTransitionOnChange
    >
      <div className="relative min-h-screen bg-[#111317] text-[#E2E2E8] selection:bg-[#EFBE74] selection:text-[#432C00]">
        <ThreeBackground />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
        <ScrollToTop />
      </div>
    </ThemeProvider>
  )
}

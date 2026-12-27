"use client"

import type React from "react"
import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import { Navbar } from "@/components/navigation/navbar"
import { Footer } from "@/components/layout/footer"
import { ScrollToTop } from "@/components/ui/scroll-to-top"

const ThreeBackground = dynamic(
  () => import("@/components/portfolio/three-background"),
  { ssr: false }
)

interface MainLayoutProps {
  children: React.ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  const [enableDesktopBackdrop3D, setEnableDesktopBackdrop3D] = useState(false)

  useEffect(() => {
    // Only spin up the secondary full-viewport atmospheric WebGL field on desktop
    // fine-pointer devices after first paint, keeping mobile fast with zero competing contexts.
    const isDesktopFinePointer =
      window.innerWidth >= 1024 &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!isDesktopFinePointer) return

    let cancelled = false
    const activate = () => {
      if (!cancelled) setEnableDesktopBackdrop3D(true)
    }

    if ("requestIdleCallback" in window) {
      const id = (
        window as unknown as {
          requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number
          cancelIdleCallback: (id: number) => void
        }
      ).requestIdleCallback(activate, { timeout: 1200 })
      return () => {
        cancelled = true
        ;(
          window as unknown as { cancelIdleCallback: (id: number) => void }
        ).cancelIdleCallback(id)
      }
    }

    const timer = setTimeout(activate, 450)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-[#111317] text-[#E2E2E8] selection:bg-[#EFBE74] selection:text-[#432C00]">
      {/* Lightweight zero-cost atmospheric lighting fallback visible instantly on all devices */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 45% at 72% 18%, rgba(239, 190, 116, 0.06), transparent 65%), radial-gradient(ellipse 65% 50% at 18% 82%, rgba(166, 201, 250, 0.045), transparent 65%)",
        }}
      />
      {enableDesktopBackdrop3D && <ThreeBackground />}
      <Navbar />
      <main className="relative z-10">{children}</main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}

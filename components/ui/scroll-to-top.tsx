"use client"

import { useState, useEffect } from "react"
import { ArrowUp } from "lucide-react"

export const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setIsVisible(window.scrollY > 500)
        ticking = false
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div
      className={`fixed bottom-6 left-6 z-40 transition-all duration-150 ${
        isVisible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-2 pointer-events-none"
      }`}
    >
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Voltar ao topo"
        tabIndex={isVisible ? 0 : -1}
        className="h-10 w-10 inline-flex items-center justify-center rounded-[4px] bg-[#1E2024]/95 border border-[#4F4539] hover:border-[#EFBE74] text-[#D3C4B4] hover:text-[#EFBE74] transition-colors duration-150"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  )
}

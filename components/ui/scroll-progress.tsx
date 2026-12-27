"use client"

import { useEffect, useRef } from "react"

export function ScrollProgressRail() {
  const barRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let rafId = 0

    const update = () => {
      rafId = 0
      const el = barRef.current
      if (!el) return
      const doc = document.documentElement
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll))
      el.style.transform = `scaleX(${progress})`
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      style={{ transform: "scaleX(0)" }}
      className="fixed top-16 left-0 right-0 h-[2px] bg-[#EFBE74] origin-left z-50 pointer-events-none will-change-transform"
    />
  )
}

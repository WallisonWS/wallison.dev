"use client"

import { useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  spotlightColor?: string
  tone?: "lowest" | "low" | "default" | "high"
}

const TONE_CLASSES = {
  lowest: "bg-[#0C0E12]/95",
  low: "bg-[#1A1C20]/95",
  default: "bg-[#1E2024]/95",
  high: "bg-[#282A2E]/95",
} as const

/**
 * Option A — Brutalist Cinema Editorial architectural surface.
 * Sharp 4px corners, 1px warm bronze-charcoal hairline border (#4F4539),
 * and subtle warm-brass specular mouse spotlight.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(239, 190, 116, 0.08)",
  tone = "default",
  ...props
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.buttons !== 0) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative overflow-hidden rounded-[4px] border border-[#4F4539] transition-colors duration-150 hover:border-[#EFBE74]/75",
        TONE_CLASSES[tone],
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute -inset-px transition-opacity duration-200 z-10"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(440px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      {children}
    </div>
  )
}

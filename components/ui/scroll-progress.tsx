"use client"

import { motion, useScroll, useSpring } from "framer-motion"

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-16 left-0 right-0 h-[2px] bg-[#EFBE74] origin-left z-50 pointer-events-none"
    />
  )
}

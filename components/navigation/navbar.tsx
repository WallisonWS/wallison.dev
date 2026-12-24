"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { Menu, X, Command, FileText } from "lucide-react"
import { PROFILE } from "@/lib/portfolio-data"
import { ScrollProgressRail } from "@/components/ui/scroll-progress"

const NAV_ITEMS = [
  { id: "home", label: "Início" },
  { id: "about", label: "Sobre" },
  { id: "architecture", label: "Arquitetura" },
  { id: "projects", label: "Projetos" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contato" },
]

export const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    let requestId: number | null = null
    let ticking = false

    const handleScroll = () => {
      const y = window.scrollY
      if (!ticking) {
        requestId = requestAnimationFrame(() => {
          const sections = document.querySelectorAll<HTMLElement>("section[id]")
          for (const section of sections) {
            const top = section.offsetTop - 120
            const height = section.offsetHeight
            if (y >= top && y < top + height) {
              setActiveSection(section.id)
              break
            }
          }
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (requestId !== null) cancelAnimationFrame(requestId)
    }
  }, [])

  const handleNavClick = useCallback((id: string) => {
    setIsMobileMenuOpen(false)
    const element = document.getElementById(id)
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 68,
        behavior: "smooth",
      })
    }
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#0C0E12]/95 backdrop-blur-md border-b border-[#4F4539]">
        <div className="max-w-[1344px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <Link
              href="/"
              className="font-display text-lg text-[#E2E2E8] tracking-tight hover:text-[#EFBE74] transition-colors duration-150"
            >
              Wallison.dev
            </Link>
            <span className="hidden sm:inline-block font-mono text-[11px] font-medium text-[#EFBE74] bg-[#282A2E] px-2 py-0.5 rounded-[2px] border border-[#4F4539]">
              {PROFILE.handle}
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`text-[14px] transition-colors duration-150 ${
                    active
                      ? "text-[#E2E2E8] font-medium"
                      : "text-[#D3C4B4] hover:text-[#EFBE74]"
                  }`}
                >
                  {item.label}
                </button>
              )
            })}

            <div className="flex items-center gap-2 pl-2 border-l border-[#4F4539]/70">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("wallison:open-command-palette"))}
                title="Abrir paleta rápida (Ctrl+K)"
                aria-label="Abrir paleta de comandos rápida (Ctrl+K)"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#D3C4B4] border border-[#4F4539] bg-[#1A1C20] px-2.5 py-1.5 rounded-[4px] hover:border-[#EFBE74] hover:text-[#EFBE74] transition-colors duration-150"
              >
                <Command className="w-3 h-3 text-[#EFBE74]" />
                <span>Ctrl K</span>
              </button>

              <a
                href={PROFILE.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#E2E2E8] border border-[#4F4539] bg-[#1E2024] px-3 py-1.5 rounded-[4px] hover:border-[#EFBE74] hover:text-[#EFBE74] transition-colors duration-150"
              >
                <FileText className="w-3 h-3 text-[#EFBE74]" />
                CV PDF
              </a>

              <a
                href={PROFILE.hub3d}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#432C00] bg-[#EFBE74] px-3 py-1.5 rounded-[4px] hover:bg-[#C89B54] transition-colors duration-150"
              >
                Hub 3D ↗
              </a>
            </div>
          </nav>

          {/* Mobile Menu & Command Palette Controls */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("wallison:open-command-palette"))}
              className="p-2 rounded-[4px] bg-[#1A1C20] border border-[#4F4539] text-[#EFBE74]"
              aria-label="Abrir busca rápida"
            >
              <Command className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-[4px] bg-[#1E2024] border border-[#4F4539] text-[#D3C4B4] hover:text-[#EFBE74]"
              aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>
      <ScrollProgressRail />

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="fixed top-16 left-0 right-0 z-40 bg-[#0C0E12]/98 border-b border-[#4F4539] p-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full px-3.5 py-2.5 rounded-[4px] text-left text-sm transition-colors ${
                    activeSection === item.id
                      ? "bg-[#1E2024] text-[#EFBE74] border border-[#4F4539]"
                      : "text-[#D3C4B4] hover:text-[#E2E2E8]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <a
                  href={PROFILE.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-[4px] bg-[#1E2024] border border-[#4F4539] text-[#E2E2E8] text-xs font-mono uppercase tracking-wider"
                >
                  <FileText className="w-3.5 h-3.5 text-[#EFBE74]" />
                  CV (PDF)
                </a>
                <a
                  href={PROFILE.hub3d}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-3 py-2.5 rounded-[4px] bg-[#EFBE74] text-[#432C00] text-xs font-mono font-semibold uppercase tracking-wider"
                >
                  Hub 3D ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

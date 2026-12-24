"use client"

import { memo, useCallback } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { Box } from "lucide-react"
import HeroThreeCore from "@/components/portfolio/hero-three-core"
import BioSection from "@/components/portfolio/bio-section"
import ProjectsSection from "@/components/portfolio/projects-section"
import SkillsGrid from "@/components/portfolio/skills-grid"
import ContactForm from "@/components/portfolio/contact-form"
import ChatBot from "@/components/chat/chat-bot"
import { PROFILE } from "@/lib/portfolio-data"

const MemoizedHeroThreeCore = memo(HeroThreeCore)
const MemoizedBioSection = memo(BioSection)
const MemoizedProjectsSection = memo(ProjectsSection)
const MemoizedSkillsGrid = memo(SkillsGrid)
const MemoizedContactForm = memo(ContactForm)
const MemoizedChatBot = memo(ChatBot)

export default function PortfolioContainer() {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const bgX = useSpring(rawX, { stiffness: 45, damping: 24 })
  const bgY = useSpring(rawY, { stiffness: 45, damping: 24 })

  const handleHeroMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      rawX.set(-nx * 20)
      rawY.set(-ny * 14)
    },
    [rawX, rawY]
  )

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 68,
        behavior: "smooth",
      })
    }
  }, [])

  return (
    <div className="relative">
      {/* Option A — Full-Bleed Atmospheric Brutalist Cinema Hero */}
      <section
        id="home"
        onMouseMove={handleHeroMouseMove}
        className="relative w-full min-h-[calc(100vh-4rem)] flex flex-col justify-between border-b border-[#4F4539] overflow-hidden"
      >
        {/* Full-bleed mouse-parallax Nano Banana brutalist architecture photo */}
        <div className="absolute inset-0 -z-20 overflow-hidden pointer-events-none">
          <motion.div style={{ x: bgX, y: bgY }} className="absolute -inset-6">
            <img
              src="/images/hero-cinema-backdrop.jpg"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center opacity-[0.46] brightness-[0.88] contrast-[1.06] scale-[1.04]"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#111317] via-[#111317]/85 to-[#111317]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111317] via-transparent to-[#111317]/40" />
        </div>

        {/* Main Asymmetric 12-Column Editorial Hero Grid */}
        <div className="relative z-10 max-w-[1344px] w-full mx-auto px-4 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-12 flex-1 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Column (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-7 flex flex-col gap-6"
            >
              <span className="font-mono text-xs font-medium text-[#EFBE74] uppercase tracking-[0.12em]">
                Medicina Diagnóstica · Infraestrutura · Open Source
              </span>

              <h1 className="font-display text-5xl sm:text-6xl xl:text-[64px] font-normal text-[#E2E2E8] leading-[1.06] tracking-[-0.025em] text-balance">
                {PROFILE.name}
              </h1>

              <p className="text-base sm:text-[17px] text-[#D3C4B4] max-w-2xl leading-[1.65]">
                Analista de Sistemas na área de medicina diagnóstica no Brasil, formado em ADS e cursando pós-graduação em Engenharia de Software. Vim da linha de frente de redes e infraestrutura (FortiGate, pfSense, switches Aruba, VLANs, Active Directory, XCP-ng, Linux) e, no tempo livre, faço ferramentas open-source gratuitas que rodam direto no navegador, sem rastreamento.
              </p>

              {/* Primary & Secondary Architectural Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection("diretorio")}
                  className="inline-flex items-center justify-center gap-2 bg-[#EFBE74] text-[#432C00] px-6 py-3 rounded-[4px] font-mono text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#C89B54] transition-colors duration-150"
                >
                  Explorar 24 Projetos
                </button>

                <a
                  href={PROFILE.hub3d}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#282A2E] text-[#E2E2E8] border border-[#4F4539] px-6 py-3 rounded-[4px] font-mono text-xs font-medium uppercase tracking-[0.08em] hover:border-[#EFBE74] hover:text-[#EFBE74] transition-colors duration-150"
                >
                  <Box className="w-4 h-4 text-[#EFBE74]" />
                  Hub 3D em Tela Cheia
                </a>
              </div>

              {/* Hairline-Separated Mono Social Links */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-5 border-t border-[#4F4539]/70 font-mono text-xs">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D3C4B4] hover:text-[#EFBE74] transition-colors duration-150"
                >
                  GitHub (@WallisonWS)
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D3C4B4] hover:text-[#EFBE74] transition-colors duration-150"
                >
                  LinkedIn (osintpaw)
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-[#D3C4B4] hover:text-[#EFBE74] transition-colors duration-150"
                >
                  {PROFILE.email}
                </a>
                <a
                  href={PROFILE.sponsors}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#EFBE74] hover:underline"
                >
                  GitHub Sponsors
                </a>
              </div>
            </motion.div>

            {/* Right Interactive 3D / CLI Showcase Container (5 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-5 w-full"
            >
              <MemoizedHeroThreeCore />
            </motion.div>
          </div>
        </div>

        {/* Option A — Bottom Full-Width Architectural Telemetry Strip */}
        <div className="relative z-10 w-full bg-[#0C0E12]/95 border-t border-[#4F4539]">
          <div className="max-w-[1344px] mx-auto px-4 sm:px-8 lg:pl-12 lg:pr-52 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <div className="flex items-baseline justify-between gap-2 lg:border-r lg:border-[#4F4539] lg:pr-6">
              <span className="font-display text-2xl text-[#EFBE74] tabular-nums">24+</span>
              <span className="font-mono text-[11px] text-[#D3C4B4] uppercase tracking-wider text-right">
                Projetos no GitHub
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2 lg:border-r lg:border-[#4F4539] lg:pr-6">
              <span className="font-display text-2xl text-[#E2E2E8] tabular-nums">22</span>
              <span className="font-mono text-[11px] text-[#D3C4B4] uppercase tracking-wider text-right">
                Apps no navegador
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2 lg:border-r lg:border-[#4F4539] lg:pr-6">
              <span className="font-display text-2xl text-[#E2E2E8] tabular-nums">0</span>
              <span className="font-mono text-[11px] text-[#D3C4B4] uppercase tracking-wider text-right">
                Coleta de dados (LGPD)
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-display text-2xl text-[#A6C9FA]">Infra → Dev</span>
              <span className="font-mono text-[11px] text-[#D3C4B4] uppercase tracking-wider text-right">
                Trajetória
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery-Style Asymmetric Bento: Sobre Mim */}
      <MemoizedBioSection />

      {/* Asymmetric 7/5 & 5/7 Bento Featured Projects + Searchable 24-Project Directory */}
      <MemoizedProjectsSection />

      {/* 3-Domain Architectural Skills Section */}
      <section id="skills" className="border-b border-[#4F4539] relative">
        <div className="max-w-[1344px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20">
          <div className="mb-10">
            <span className="font-mono text-xs font-medium text-[#EFBE74] uppercase tracking-[0.12em] block mb-2">
              Stack Técnico
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#E2E2E8] tracking-tight">
              Competências &amp; Ferramentas
            </h2>
          </div>

          <MemoizedSkillsGrid />
        </div>
      </section>

      {/* Asymmetric 5/7 Contact Section */}
      <section id="contact" className="relative">
        <div className="max-w-[1344px] mx-auto px-4 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-24">
          <MemoizedContactForm />
        </div>
      </section>

      {/* Understated Option A Pill Gemini AI Assistant */}
      <MemoizedChatBot />
    </div>
  )
}

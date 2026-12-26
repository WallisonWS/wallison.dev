"use client"

import { memo, useCallback } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { Box, FileText } from "lucide-react"
import HeroThreeCore from "@/components/portfolio/hero-three-core"
import BioSection from "@/components/portfolio/bio-section"
import ArchitectureLensSection from "@/components/portfolio/architecture-lens-section"
import ProjectsSection from "@/components/portfolio/projects-section"
import SkillsGrid from "@/components/portfolio/skills-grid"
import ContactForm from "@/components/portfolio/contact-form"
import ChatBot from "@/components/chat/chat-bot"
import CommandPalette from "@/components/ui/command-palette"
import { IMPACT_PILLARS, PROFILE } from "@/lib/portfolio-data"

const MemoizedHeroThreeCore = memo(HeroThreeCore)
const MemoizedBioSection = memo(BioSection)
const MemoizedArchitectureLensSection = memo(ArchitectureLensSection)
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
                Analista de Sistemas | Governança de TI | Processos e Segurança da Informação
              </span>

              <img src="https://avatars.githubusercontent.com/u/96703422?v=4" alt="Foto de Wallison Pereira" className="w-20 h-20 rounded-full border border-[#EFBE74] object-cover" /><h1 className="font-display text-5xl sm:text-6xl xl:text-[64px] font-normal text-[#E2E2E8] leading-[1.06] tracking-[-0.025em] text-balance">
                {PROFILE.name}
              </h1>

              <p className="text-base sm:text-[17px] text-[#D3C4B4] max-w-2xl leading-[1.65]">
                Trabalho como analista de sistemas em medicina diagnóstica, em Goiânia. Sou formado em ADS e estou cursando Engenharia de Software. Minha base vem de redes e infraestrutura, e hoje aplico isso em processos, integrações, banco de dados e segurança da informação.
              </p>

              {/* High-Signal Scannable Stack Chips (Stitch UX Audit) */}
              <div className="flex flex-wrap items-center gap-2">
                {[
                  "Medicina Diagnóstica · LGPD",
                  "FortiGate · pfSense · Aruba",
                  "Active Directory · XCP-ng · Linux",
                  "GCP · Azure · OWASP LLM",
                  "Python · TypeScript · Go",
                ].map((chip) => (
                  <span
                    key={chip}
                    className="px-2.5 py-1 rounded-[2px] bg-[#0C0E12]/85 border border-[#4F4539] font-mono text-[11px] text-[#D3C4B4]"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              {/* Primary & Secondary Architectural Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection("architecture")}
                  className="inline-flex items-center justify-center gap-2 bg-[#EFBE74] text-[#432C00] px-6 py-3 rounded-[4px] font-mono text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#C89B54] transition-colors duration-150"
                >
                  Ver experiência e projetos
                </button>

                <a
                  href={PROFILE.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#282A2E] text-[#E2E2E8] border border-[#4F4539] px-5 py-3 rounded-[4px] font-mono text-xs font-medium uppercase tracking-[0.08em] hover:border-[#EFBE74] hover:text-[#EFBE74] transition-colors duration-150"
                >
                  <FileText className="w-3.5 h-3.5 text-[#EFBE74]" />
                  Baixar currículo (PDF)
                </a>

                <a
                  href={PROFILE.hub3d}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#1A1C20] text-[#D3C4B4] border border-[#4F4539] px-4 py-3 rounded-[4px] font-mono text-xs font-medium uppercase tracking-[0.08em] hover:border-[#EFBE74] hover:text-[#EFBE74] transition-colors duration-150"
                >
                  <Box className="w-4 h-4 text-[#EFBE74]" />
                  Projetos em 3D (extra) ↗
                </a>
              </div>

              {/* Hairline-Separated Mono Social Links */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-5 border-t border-[#4F4539]/70 font-mono text-xs">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#EFBE74] hover:underline"
                >
                  LinkedIn — conectar ↗
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D3C4B4] hover:text-[#EFBE74] transition-colors duration-150"
                >
                  GitHub (@WallisonWS)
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
                  className="text-[#9B8F7F] hover:text-[#EFBE74] transition-colors duration-150"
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

        {/* Option A — Bottom Full-Width Executive Value Pillars Strip */}
        <div className="relative z-10 w-full bg-[#0C0E12]/95 border-t border-[#4F4539]">
          <div className="max-w-[1344px] mx-auto px-4 sm:px-8 lg:pl-12 lg:pr-52 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0">
            {IMPACT_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className={`flex flex-col gap-1 ${
                  idx < IMPACT_PILLARS.length - 1
                    ? "lg:border-r lg:border-[#4F4539] lg:pr-6"
                    : ""
                } ${idx > 0 ? "lg:pl-6" : ""}`}
              >
                <span className="font-mono text-[10px] text-[#9B8F7F] uppercase tracking-[0.12em]">
                  {pillar.eyebrow}
                </span>
                <span
                  className={`font-display text-lg leading-tight ${
                    pillar.accent === "brass"
                      ? "text-[#EFBE74]"
                      : pillar.accent === "sky"
                        ? "text-[#A6C9FA]"
                        : "text-[#E2E2E8]"
                  }`}
                >
                  {pillar.title}
                </span>
                <span className="text-xs text-[#D3C4B4] leading-snug">
                  {pillar.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery-Style Asymmetric Bento: Sobre Mim */}
      <section className="border-b border-[#4F4539]"><div className="max-w-[1344px] mx-auto px-4 sm:px-8 lg:px-12 py-12 grid md:grid-cols-3 gap-8">
        <div><h2 className="font-display text-2xl text-[#E2E2E8]">Certificações</h2><ul className="mt-3 space-y-2 text-sm text-[#D3C4B4]"><li>Fortinet NSE 1, 2 e 3</li><li><a className="text-[#EFBE74] hover:underline" href="https://www.skills.google/public_profiles/6b466735-26ac-4375-a482-0f04854428bb" target="_blank" rel="noopener noreferrer">Google Skills — perfil público ↗</a></li><li>Gemini Agent Ready</li><li>Preparação Cisco CCNA</li></ul></div>
        <div><h2 className="font-display text-2xl text-[#E2E2E8]">English summary</h2><p className="mt-3 text-sm leading-relaxed text-[#D3C4B4]">Systems Analyst working in diagnostic medicine in Brazil. I focus on IT governance, processes, SQL databases, information security and integrations, with a background in corporate networks and infrastructure.</p></div>
        <div><h2 className="font-display text-2xl text-[#E2E2E8]">Contato direto</h2><p className="mt-3 text-sm text-[#D3C4B4]">Prefere falar pelo LinkedIn?</p><a className="inline-block mt-3 text-[#EFBE74] hover:underline" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">Conectar no LinkedIn ↗</a></div>
      </div></section>
      <MemoizedBioSection />

      {/* Subframe-Designed Recruiter Role Lens & Engineering Case Studies */}
      <MemoizedArchitectureLensSection />

      {/* Asymmetric 7/5 & 5/7 Bento Featured Projects + Searchable Directory */}
      <MemoizedProjectsSection />

      {/* 3-Domain Architectural Skills Section */}
      <section id="skills" className="border-b border-[#4F4539] relative">
        <div className="max-w-[1344px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20">
          <div className="mb-10">
            <span className="font-mono text-xs font-medium text-[#EFBE74] uppercase tracking-[0.12em] block mb-2">
              Domínios de Atuação
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#E2E2E8] tracking-tight">
              Stack &amp; Competências Técnicas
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

      {/* Global Keyboard-First Command Palette (⌘K / Ctrl+K) */}
      <CommandPalette />

      {/* Understated Option A Pill Gemini AI Assistant */}
      <MemoizedChatBot />
    </div>
  )
}

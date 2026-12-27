"use client"

import { memo, useCallback, useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import { Box, FileText } from "lucide-react"
import { FEATURED_PROJECTS, IMPACT_PILLARS, PROFILE } from "@/lib/portfolio-data"

function HeroThreeCoreSkeleton() {
  const first = FEATURED_PROJECTS[0]
  return (
    <div className="bg-[#0C0E12]/95 border border-[#4F4539] rounded-[4px] overflow-hidden flex flex-col">
      <div className="px-4 py-3 bg-[#1E2024] border-b border-[#4F4539] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Box className="w-4 h-4 text-[#EFBE74] shrink-0" />
          <span className="font-mono text-[11px] font-medium text-[#E2E2E8] uppercase tracking-wider truncate">
            Hub Interativo // Three.js &amp; CLI
          </span>
        </div>
        <div className="inline-flex bg-[#0C0E12] border border-[#4F4539] rounded-[2px] p-0.5">
          <span className="px-2.5 py-1 rounded-[2px] font-mono text-[11px] font-medium bg-[#EFBE74] text-[#432C00]">
            3D
          </span>
          <span className="px-2.5 py-1 rounded-[2px] font-mono text-[11px] font-medium text-[#D3C4B4]">
            CLI
          </span>
        </div>
      </div>

      <div className="relative w-full h-[300px] sm:h-[325px] bg-[#0C0E12] flex items-center justify-center">
        <div className="w-28 h-28 rounded-full border border-[#EFBE74]/30 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full border border-[#4F4539] bg-[#1A1C20]/80 animate-pulse" />
        </div>
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between pointer-events-none">
          <span className="font-mono text-[11px] text-[#D3C4B4]">
            ARQUITETURA INTERATIVA · ZERO-TRUST
          </span>
          <span className="font-mono text-[11px] text-[#EFBE74]">
            GLSL SHADER / WEBGL
          </span>
        </div>
      </div>

      <div className="px-4 py-2.5 border-t border-[#4F4539] flex flex-wrap gap-1.5 bg-[#1A1C20]">
        {FEATURED_PROJECTS.map((proj, idx) => (
          <span
            key={proj.id}
            className={`px-2.5 py-1 rounded-[2px] text-[11px] font-mono ${
              idx === 0
                ? "bg-[#EFBE74] text-[#432C00] font-semibold"
                : "bg-[#0C0E12] text-[#D3C4B4] border border-[#4F4539]"
            }`}
          >
            {proj.title}
          </span>
        ))}
      </div>

      <div className="p-4 border-t border-[#4F4539] bg-[#1E2024] flex gap-3.5 items-center">
        <div className="hidden sm:block w-24 h-20 rounded-[2px] overflow-hidden border border-[#4F4539] shrink-0 bg-[#0C0E12]">
          <img
            src="/images/headroom-shield-thumb.webp"
            alt={first.title}
            width={96}
            height={80}
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base text-[#E2E2E8] truncate">{first.title}</h3>
            <span className="text-[11px] font-mono text-[#EFBE74] shrink-0 tabular-nums">
              {first.version || "LIVE"}
            </span>
          </div>
          <p className="text-xs text-[#D3C4B4] leading-relaxed mt-1 line-clamp-2">
            {first.summary}
          </p>
          <div className="h-[26px] mt-2.5" />
        </div>
      </div>
    </div>
  )
}

const HeroThreeCore = dynamic(() => import("@/components/portfolio/hero-three-core"), {
  ssr: false,
  loading: () => <HeroThreeCoreSkeleton />,
})

const BioSection = dynamic(() => import("@/components/portfolio/bio-section"))
const ArchitectureLensSection = dynamic(
  () => import("@/components/portfolio/architecture-lens-section")
)
const ProjectsSection = dynamic(() => import("@/components/portfolio/projects-section"))
const SkillsGrid = dynamic(() => import("@/components/portfolio/skills-grid"))
const ContactForm = dynamic(() => import("@/components/portfolio/contact-form"))

const ChatBot = dynamic(() => import("@/components/chat/chat-bot"), { ssr: false })
const CommandPalette = dynamic(() => import("@/components/ui/command-palette"), {
  ssr: false,
})

const MemoizedBioSection = memo(BioSection)
const MemoizedArchitectureLensSection = memo(ArchitectureLensSection)
const MemoizedProjectsSection = memo(ProjectsSection)
const MemoizedSkillsGrid = memo(SkillsGrid)
const MemoizedContactForm = memo(ContactForm)

const STACK_CHIPS = [
  "Medicina Diagnóstica · LGPD",
  "FortiGate · pfSense · Aruba",
  "Active Directory · XCP-ng · Linux",
  "GCP · Azure · OWASP LLM",
  "Python · TypeScript · Go",
] as const

export default function PortfolioContainer() {
  const bgParallaxRef = useRef<HTMLDivElement | null>(null)
  const rafParallaxRef = useRef<number>(0)
  const [mountOverlays, setMountOverlays] = useState(false)

  useEffect(() => {
    let activated = false
    const activate = () => {
      if (!activated) {
        activated = true
        setMountOverlays(true)
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        activate()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("wallison:open-command-palette", activate)
    window.addEventListener("wallison:open-chat", activate)

    const timer = setTimeout(activate, 900)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("wallison:open-command-palette", activate)
      window.removeEventListener("wallison:open-chat", activate)
      if (rafParallaxRef.current) cancelAnimationFrame(rafParallaxRef.current)
    }
  }, [])

  const handleHeroMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (window.innerWidth < 1024) return
    const nx = e.clientX / window.innerWidth - 0.5
    const ny = e.clientY / window.innerHeight - 0.5
    if (rafParallaxRef.current) return
    rafParallaxRef.current = requestAnimationFrame(() => {
      rafParallaxRef.current = 0
      const el = bgParallaxRef.current
      if (el) {
        el.style.transform = `translate3d(${(-nx * 18).toFixed(1)}px, ${(-ny * 12).toFixed(1)}px, 0)`
      }
    })
  }, [])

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
        {/* Full-bleed responsive WebP Hero backdrop with GPU mouse parallax on desktop */}
        <div className="absolute inset-0 -z-20 overflow-hidden pointer-events-none">
          <div
            ref={bgParallaxRef}
            className="absolute -inset-6 transition-transform duration-300 ease-out will-change-transform"
          >
            <picture>
              <source
                media="(max-width: 768px)"
                srcSet="/images/hero-cinema-backdrop-mobile.webp"
                type="image/webp"
              />
              <source srcSet="/images/hero-cinema-backdrop.webp" type="image/webp" />
              <img
                src="/images/hero-cinema-backdrop.webp"
                alt=""
                aria-hidden="true"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-center opacity-[0.46] brightness-[0.88] contrast-[1.06] scale-[1.04]"
              />
            </picture>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#111317] via-[#111317]/85 to-[#111317]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111317] via-transparent to-[#111317]/40" />
        </div>

        {/* Main Asymmetric 12-Column Editorial Hero Grid */}
        <div className="relative z-10 max-w-[1344px] w-full mx-auto px-4 sm:px-8 lg:px-12 pt-10 sm:pt-16 lg:pt-20 pb-10 sm:pb-12 flex-1 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Column (7 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
              <span className="font-mono text-xs font-medium text-[#EFBE74] uppercase tracking-[0.12em]">
                Analista de Sistemas | Governança de TI | Processos e Segurança da Informação
              </span>

              <div className="flex items-center gap-4 sm:gap-5">
                <img
                  src="https://avatars.githubusercontent.com/u/96703422?v=4&s=160"
                  alt="Foto de Wallison Pereira"
                  width={80}
                  height={80}
                  decoding="async"
                  fetchPriority="high"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#EFBE74] object-cover shrink-0"
                />
                <h1 className="font-display text-4xl sm:text-6xl xl:text-[64px] font-normal text-[#E2E2E8] leading-[1.06] tracking-[-0.025em] text-balance">
                  {PROFILE.name}
                </h1>
              </div>

              <p className="text-[15px] sm:text-[17px] text-[#D3C4B4] max-w-2xl leading-[1.65]">
                Trabalho como analista de sistemas em medicina diagnóstica, em Goiânia. Sou formado
                em ADS e estou cursando Engenharia de Software. Minha base vem de redes e
                infraestrutura, e hoje aplico isso em processos, integrações, banco de dados e
                segurança da informação.
              </p>

              {/* High-Signal Scannable Stack Chips */}
              <div className="flex flex-wrap items-center gap-2">
                {STACK_CHIPS.map((chip) => (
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
                  className="inline-flex items-center justify-center gap-2 bg-[#EFBE74] text-[#432C00] px-5 sm:px-6 py-3 rounded-[4px] font-mono text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#C89B54] transition-colors duration-150"
                >
                  Ver experiência e projetos
                </button>

                <a
                  href={PROFILE.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#282A2E] text-[#E2E2E8] border border-[#4F4539] px-4 sm:px-5 py-3 rounded-[4px] font-mono text-xs font-medium uppercase tracking-[0.08em] hover:border-[#EFBE74] hover:text-[#EFBE74] transition-colors duration-150"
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
            </div>

            {/* Right Interactive 3D / CLI Showcase Container (5 cols) */}
            <div className="lg:col-span-5 w-full">
              <HeroThreeCore />
            </div>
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
                <span className="text-xs text-[#D3C4B4] leading-snug">{pillar.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications, English Summary & Direct LinkedIn Band */}
      <section className="border-b border-[#4F4539] cv-auto">
        <div className="max-w-[1344px] mx-auto px-4 sm:px-8 lg:px-12 py-12 grid md:grid-cols-3 gap-8">
          <div>
            <h2 className="font-display text-2xl text-[#E2E2E8]">Certificações</h2>
            <ul className="mt-3 space-y-2 text-sm text-[#D3C4B4]">
              <li>Fortinet NSE 1, 2 e 3</li>
              <li>
                <a
                  className="text-[#EFBE74] hover:underline"
                  href="https://www.skills.google/public_profiles/6b466735-26ac-4375-a482-0f04854428bb"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Skills — perfil público ↗
                </a>
              </li>
              <li>Gemini Agent Ready</li>
              <li>Preparação Cisco CCNA</li>
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl text-[#E2E2E8]">English summary</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#D3C4B4]">
              Systems Analyst working in diagnostic medicine in Brazil. I focus on IT governance,
              processes, SQL databases, information security and integrations, with a background in
              corporate networks and infrastructure.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-[#E2E2E8]">Contato direto</h2>
            <p className="mt-3 text-sm text-[#D3C4B4]">Prefere falar pelo LinkedIn?</p>
            <a
              className="inline-block mt-3 text-[#EFBE74] hover:underline"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              Conectar no LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      {/* Gallery-Style Asymmetric Bento: Sobre Mim */}
      <div className="cv-auto">
        <MemoizedBioSection />
      </div>

      {/* Subframe-Designed Recruiter Role Lens, Live Pipeline & Engineering Case Studies */}
      <div className="cv-auto">
        <MemoizedArchitectureLensSection />
      </div>

      {/* Asymmetric 7/5 & 5/7 Bento Featured Projects + Searchable Directory */}
      <div className="cv-auto">
        <MemoizedProjectsSection />
      </div>

      {/* 3-Domain Architectural Skills Section */}
      <section id="skills" className="border-b border-[#4F4539] relative cv-auto">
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
      <section id="contact" className="relative cv-auto">
        <div className="max-w-[1344px] mx-auto px-4 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-24">
          <MemoizedContactForm />
        </div>
      </section>

      {/* Deferred Interactive Overlays (mounted right after first paint) */}
      {mountOverlays && (
        <>
          <CommandPalette />
          <ChatBot />
        </>
      )}
    </div>
  )
}

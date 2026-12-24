"use client"

import { memo, useCallback, useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import {
  Github,
  Linkedin,
  Mail,
  ArrowDown,
  ArrowUpRight,
  Heart,
  Layers,
} from "lucide-react"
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

const HERO_STRIP = [
  { label: "ATUAÇÃO ATUAL", value: "Analista de Sistemas · Medicina Diagnóstica" },
  { label: "BASE OPERACIONAL", value: "FortiGate · pfSense · Aruba · Linux · XCP-ng" },
  { label: "CÓDIGO ABERTO", value: "24+ Repositórios · 22 Apps no Navegador" },
  { label: "PRIVACIDADE", value: "Local-First · Zero Telemetria · LGPD" },
]

export default function PortfolioContainer() {
  const [brTime, setBrTime] = useState("")
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const bgX = useSpring(rawX, { stiffness: 45, damping: 24 })
  const bgY = useSpring(rawY, { stiffness: 45, damping: 24 })

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Intl.DateTimeFormat("pt-BR", {
          timeZone: "America/Sao_Paulo",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date())
        setBrTime(`${now} BRT`)
      } catch {
        setBrTime("Brasil")
      }
    }
    updateClock()
    const id = setInterval(updateClock, 30000)
    return () => clearInterval(id)
  }, [])

  const handleHeroMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      rawX.set(-nx * 24)
      rawY.set(-ny * 16)
    },
    [rawX, rawY]
  )

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 76,
        behavior: "smooth",
      })
    }
  }, [])

  return (
    <div className="relative">
      {/* Full-Bleed Cinema Hero Section */}
      <section
        id="home"
        onMouseMove={handleHeroMouseMove}
        className="min-h-screen flex flex-col justify-between relative pt-24 pb-8 px-4 sm:px-6 overflow-hidden border-b border-white/[0.07]"
      >
        {/* Full-Bleed Mouse-Parallax Architectural Cinema Backdrop (Nano Banana) */}
        <div className="absolute inset-0 -z-20 overflow-hidden pointer-events-none">
          <motion.div
            style={{ x: bgX, y: bgY }}
            className="absolute -inset-8"
          >
            <img
              src="/images/hero-cinema-backdrop.jpg"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center opacity-[0.42] brightness-[0.85] contrast-[1.08] scale-[1.04]"
            />
          </motion.div>
          {/* Editorial Cinema Scrim for crisp white typography readability */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(105deg, rgba(6,7,11,0.92) 0%, rgba(6,7,11,0.68) 48%, rgba(6,7,11,0.52) 100%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#06070b] via-[#06070b]/80 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#06070b]/80 to-transparent" />
        </div>

        {/* Main Asymmetric Wide Editorial Grid */}
        <div className="max-w-7xl mx-auto w-full flex-1 flex items-center py-8 sm:py-12 z-10">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            {/* Left Column: Sculptural Editorial Typography */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-7 space-y-7"
            >
              {/* Editorial Index Line */}
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-950/80 border border-white/15 text-zinc-200 backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {PROFILE.handle}
                </span>
                <span className="text-zinc-600">/</span>
                <span>Brasil{brTime ? ` · ${brTime}` : ""}</span>
                <span className="hidden sm:inline text-zinc-600">/</span>
                <span className="hidden sm:inline text-zinc-300">Sistemas &amp; Segurança</span>
              </div>

              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl xl:text-[74px] font-bold tracking-[-0.035em] leading-[1.01] text-white">
                  {PROFILE.name}
                </h1>
                <p className="text-xl sm:text-2xl xl:text-[26px] font-normal text-zinc-300 tracking-tight leading-snug max-w-2xl">
                  Analista de Sistemas na área de saúde, com raízes em infraestrutura de redes e projetos open-source focados em segurança de IA, cloud e dados.
                </p>
              </div>

              <p className="text-sm sm:text-[15px] text-zinc-400 max-w-xl leading-relaxed">
                Formado em ADS e cursando pós-graduação em Engenharia de Software. No tempo livre, crio ferramentas gratuitas que rodam direto no navegador, sem cadastro e sem coleta de dados.
              </p>

              {/* Primary Action Row */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection("projects")}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-zinc-950 hover:bg-zinc-200 font-semibold text-sm transition-all shadow-[0_12px_40px_rgba(255,255,255,0.12)]"
                >
                  <Layers className="w-4 h-4" />
                  Explorar 24 Projetos
                </button>

                <a
                  href={PROFILE.hub3d}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-zinc-950/75 hover:bg-zinc-900 border border-white/15 hover:border-white/30 text-zinc-100 font-medium text-sm backdrop-blur-xl transition-all"
                >
                  Hub 3D em Tela Cheia
                  <ArrowUpRight className="w-4 h-4 text-zinc-400" />
                </a>
              </div>

              {/* Clean Social Links */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-zinc-950/70 hover:bg-white/[0.08] border border-white/[0.09] text-xs font-mono text-zinc-300 hover:text-white backdrop-blur-md transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-zinc-950/70 hover:bg-white/[0.08] border border-white/[0.09] text-xs font-mono text-zinc-300 hover:text-white backdrop-blur-md transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-zinc-950/70 hover:bg-white/[0.08] border border-white/[0.09] text-xs font-mono text-zinc-300 hover:text-white backdrop-blur-md transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  E-mail
                </a>
                <a
                  href={PROFILE.sponsors}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-zinc-950/70 hover:bg-white/[0.08] border border-white/[0.09] text-xs font-mono text-zinc-300 hover:text-white backdrop-blur-md transition-colors"
                >
                  <Heart className="w-3.5 h-3.5 text-zinc-400" />
                  Sponsor
                </a>
              </div>
            </motion.div>

            {/* Right Column: Physical Studio-Lit Three.js Glass & Titanium Centerpiece */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12 }}
              className="lg:col-span-5 w-full"
            >
              <MemoizedHeroThreeCore />
            </motion.div>
          </div>
        </div>

        {/* Full-Width Architectural Telemetry Strip Anchoring the Hero Bottom */}
        <div className="max-w-7xl mx-auto w-full z-10 pt-6 border-t border-white/[0.08]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-center">
            {HERO_STRIP.map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-500">
                  {item.label}
                </div>
                <div className="text-xs sm:text-[13px] text-zinc-200 font-medium truncate">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-5">
            <button
              type="button"
              onClick={() => scrollToSection("about")}
              aria-label="Rolar para a seção Sobre"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono text-zinc-400 hover:text-white transition-colors"
            >
              <span>Rolar para explorar</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 01 / About, Editorial Photography Gallery & Trajectory */}
      <MemoizedBioSection />

      {/* 02 / Flagship Bento & All 24 Open-Source Projects */}
      <MemoizedProjectsSection />

      {/* 03 / Categorized Skills Stack */}
      <section id="skills" className="py-24 px-4 sm:px-6 relative border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.16em] text-zinc-500 block mb-3">
                03 / Stack Técnica
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
                Competências &amp; Ferramentas
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              O que uso no dia a dia entre análise de sistemas, segurança para IA, cloud, redes corporativas e código aberto.
            </p>
          </motion.div>

          <MemoizedSkillsGrid />
        </div>
      </section>

      {/* 04 / Contact Section */}
      <section id="contact" className="py-24 px-4 sm:px-6 relative border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-xs font-mono uppercase tracking-[0.16em] text-zinc-500 block mb-3">
              04 / Contato
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Entre em Contato
            </h2>
          </motion.div>

          <MemoizedContactForm />
        </div>
      </section>

      {/* Google AI Studio / Gemini Chat Assistant */}
      <MemoizedChatBot />
    </div>
  )
}

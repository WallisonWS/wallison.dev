"use client"

import { memo, useCallback } from "react"
import { motion } from "framer-motion"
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

export default function PortfolioContainer() {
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
      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex flex-col justify-center relative pt-24 pb-16 px-4 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center z-10">
          {/* Left Column: Identity & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 text-center lg:text-left space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-950/80 border border-white/10 backdrop-blur-md text-xs font-mono text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Analista de Sistemas</span>
              <span className="text-zinc-600">·</span>
              <span className="text-sky-400">{PROFILE.handle}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tight leading-[1.06] text-white">
              {PROFILE.name}
              <span className="block mt-2 text-2xl sm:text-3xl lg:text-[32px] font-semibold bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400 leading-tight">
                Sistemas, Infraestrutura &amp; Segurança
              </span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {PROFILE.shortBio}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-zinc-950 hover:bg-zinc-200 font-semibold text-sm transition-all shadow-lg shadow-white/5"
              >
                <Layers className="w-4 h-4" />
                Explorar 24 Projetos
              </button>

              <a
                href={PROFILE.hub3d}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-950/80 hover:bg-zinc-900 border border-sky-400/35 hover:border-sky-300/60 text-sky-300 font-medium text-sm backdrop-blur-md transition-all"
              >
                Hub 3D em Three.js
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Social Links Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-zinc-300 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-zinc-300 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-sky-400" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-zinc-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-indigo-400" />
                E-mail
              </a>
              <a
                href={PROFILE.sponsors}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-zinc-300 hover:text-rose-300 transition-colors"
              >
                <Heart className="w-3.5 h-3.5 text-rose-400" />
                Sponsor
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Mouse-Reactive Three.js Core + CLI Switcher */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 w-full"
          >
            <MemoizedHeroThreeCore />
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <motion.button
          type="button"
          onClick={() => scrollToSection("about")}
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.2, repeat: Number.POSITIVE_INFINITY }}
          aria-label="Rolar para a seção Sobre"
          className="mx-auto mt-10 p-2.5 rounded-full bg-zinc-950/70 border border-white/10 text-zinc-400 hover:text-sky-300 hover:border-sky-400/40 transition-colors z-10"
        >
          <ArrowDown className="h-4 w-4" />
        </motion.button>
      </section>

      {/* About, Metrics & Trajectory */}
      <MemoizedBioSection />

      {/* Flagship & All 24 Open-Source Projects */}
      <MemoizedProjectsSection />

      {/* Categorized Skills Stack */}
      <section id="skills" className="py-24 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-xs font-mono uppercase tracking-wider mb-4">
              Stack Técnica
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">
              Competências &amp;{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-emerald-400">
                Tecnologias
              </span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              O que eu uso no dia a dia entre análise de sistemas, segurança, redes e código aberto.
            </p>
          </motion.div>

          <MemoizedSkillsGrid />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 relative">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-300 text-xs font-mono uppercase tracking-wider mb-4">
              Contato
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

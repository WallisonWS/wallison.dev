"use client"

import { motion } from "framer-motion"
import {
  UserRound,
  GraduationCap,
  Briefcase,
  Shield,
  Network,
  Cpu,
  Database,
  MapPin,
  Lock,
  Sparkles,
} from "lucide-react"
import { SpotlightCard } from "@/components/ui/spotlight-card"
import { EDUCATION, EXPERIENCE, IMPACT_METRICS } from "@/lib/portfolio-data"

const PILLARS = [
  {
    icon: Cpu,
    title: "Análise de Sistemas",
    desc: "Rotina real em sistemas de saúde, integrações entre bases e código simples de manter.",
  },
  {
    icon: Shield,
    title: "Segurança de IA & Cloud",
    desc: "Proteção contra Prompt Injection, auditoria de permissões em GCP/Azure e cuidado com LGPD.",
  },
  {
    icon: Network,
    title: "Redes & Infraestrutura",
    desc: "Mão na massa com FortiGate, pfSense, switches Aruba, VLANs, Active Directory, XCP-ng e Linux.",
  },
  {
    icon: Database,
    title: "Dados sem Upload",
    desc: "Ferramentas de SQL e BI que rodam no seu próprio navegador, sem enviar planilhas para fora.",
  },
]

export default function BioSection() {
  return (
    <section className="py-24 px-4 sm:px-6 relative" id="about">
      <div className="max-w-7xl mx-auto">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.16em] text-zinc-500 block mb-3">
              01 / Sobre &amp; Trajetória
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Da rede física ao código aberto
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
            Como a experiência prática com servidores, firewalls e suporte direto moldou a forma como desenvolvo sistemas hoje.
          </p>
        </motion.div>

        {/* Full-Bleed Asymmetric Editorial Photography Bento (Nano Banana) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-8"
        >
          <SpotlightCard className="lg:col-span-7 group h-[280px] sm:h-[340px]">
            <img
              src="/images/workspace-editorial.jpg"
              alt="Bancada de trabalho de engenharia de software e redes"
              className="w-full h-full object-cover object-center brightness-[0.88] contrast-[1.04] transition-transform duration-700 group-hover:scale-[1.03]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 z-20">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-400">
                  AMBIENTE · ROTINA
                </span>
                <p className="text-base sm:text-lg font-semibold text-white mt-1">
                  Análise de sistemas, documentação e desenvolvimento local-first
                </p>
              </div>
              <span className="hidden sm:inline-block text-[11px] font-mono text-zinc-300 bg-zinc-950/75 border border-white/10 px-2.5 py-1 rounded-full backdrop-blur-md shrink-0">
                Brasil
              </span>
            </div>
          </SpotlightCard>

          <SpotlightCard className="lg:col-span-5 group h-[280px] sm:h-[340px]">
            <img
              src="/images/architecture-banner.jpg"
              alt="Detalhe macro de hardware escuro e vidro óptico"
              className="w-full h-full object-cover object-center brightness-[0.86] contrast-[1.06] transition-transform duration-700 group-hover:scale-[1.03]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 z-20">
              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-400">
                ENGENHARIA · PRECISÃO
              </span>
              <p className="text-base sm:text-lg font-semibold text-white mt-1">
                Segurança prática, privacidade e zero telemetria
              </p>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {IMPACT_METRICS.map((metric) => (
            <SpotlightCard key={metric.label} className="p-5">
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {metric.value}
              </div>
              <div className="text-sm font-medium text-zinc-200 mt-1.5">
                {metric.label}
              </div>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                {metric.detail}
              </p>
            </SpotlightCard>
          ))}
        </div>

        {/* Bio + Experience/Education Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Narrative Card */}
          <SpotlightCard className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-zinc-200">
                  <UserRound className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Quem sou eu</h3>
                  <p className="text-xs font-mono text-zinc-400">
                    Wallison Araujo · @WallisonWS
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-zinc-300 leading-relaxed">
                <p>
                  Oi! Eu sou o <strong className="text-white font-semibold">Wallison Araujo</strong>.
                  Hoje atuo como <strong className="text-white font-medium">Analista de Sistemas</strong> na área de
                  medicina diagnóstica no Brasil. Sou formado em{" "}
                  <strong className="text-white font-medium">Análise e Desenvolvimento de Sistemas (ADS)</strong>{" "}
                  e estou cursando pós-graduação em <strong className="text-white font-medium">Engenharia de Software</strong>.
                </p>

                <p>
                  Antes de migrar para análise de sistemas, passei o dia a dia na linha de frente da{" "}
                  <strong className="text-white font-medium">infraestrutura de TI</strong> — administrando
                  firewalls <strong className="text-white font-medium">FortiGate</strong> e{" "}
                  <strong className="text-white font-medium">pfSense</strong>, switches{" "}
                  <strong className="text-white font-medium">Aruba</strong>, VLANs, Active Directory,
                  redes UniFi e servidores virtualizados em XCP-ng.
                </p>

                <p>
                  Ter começado pela rede e pelo suporte prático moldou a forma como desenvolvo hoje:
                  código direto, confiável e com atenção real à segurança e à privacidade (
                  <strong className="text-white font-medium">LGPD</strong>). No tempo livre, crio
                  ferramentas open-source gratuitas para problemas de segurança de IA, cloud, redes e
                  análise de dados — todas sem rastreamento.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-7 pt-5 border-t border-white/[0.08]">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 bg-white/[0.04] border border-white/[0.08] px-3 py-1.5 rounded-full">
                <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                Brasil
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 bg-white/[0.04] border border-white/[0.08] px-3 py-1.5 rounded-full">
                <Lock className="w-3.5 h-3.5 text-zinc-400" />
                Zero-Trust &amp; LGPD
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 bg-white/[0.04] border border-white/[0.08] px-3 py-1.5 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-zinc-400" />
                Open Source
              </span>
            </div>
          </SpotlightCard>

          {/* Right Column: Experience + Education */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <SpotlightCard className="p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-zinc-200">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">Experiência &amp; Atuação</h3>
              </div>

              <div className="space-y-6 relative before:absolute before:left-[6px] before:top-2 before:bottom-2 before:w-px before:bg-white/[0.12]">
                {EXPERIENCE.map((exp) => (
                  <div key={exp.role} className="pl-7 relative">
                    <span className="w-3 h-3 rounded-full bg-zinc-950 border-2 border-zinc-300 absolute left-0 top-1.5" />
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[11px] font-mono text-zinc-200 bg-white/[0.06] border border-white/10 px-2 py-0.5 rounded">
                        {exp.period}
                      </span>
                      <span className="text-xs font-mono text-zinc-400">{exp.sector}</span>
                    </div>
                    <h4 className="text-base font-semibold text-white">{exp.role}</h4>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mt-1.5">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {exp.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.07] text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-zinc-200">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">Formação Acadêmica</h3>
              </div>

              <div className="space-y-5 relative before:absolute before:left-[6px] before:top-2 before:bottom-2 before:w-px before:bg-white/[0.12]">
                {EDUCATION.map((edu) => (
                  <div key={edu.title} className="pl-7 relative">
                    <span className="w-3 h-3 rounded-full bg-zinc-950 border-2 border-zinc-400 absolute left-0 top-1.5" />
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[11px] font-mono text-zinc-200 bg-white/[0.06] border border-white/10 px-2 py-0.5 rounded">
                        {edu.status}
                      </span>
                      <span className="text-xs font-mono text-zinc-400">{edu.institution}</span>
                    </div>
                    <h4 className="text-sm sm:text-base font-semibold text-white">{edu.title}</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed mt-1">
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* 4 Core Engineering Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <SpotlightCard key={pillar.title} className="p-5 hover:-translate-y-0.5 transition-transform">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-zinc-200" />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1.5">{pillar.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{pillar.desc}</p>
              </SpotlightCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}

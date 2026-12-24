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
import { EDUCATION, EXPERIENCE, IMPACT_METRICS } from "@/lib/portfolio-data"

const PILLARS = [
  {
    icon: Cpu,
    title: "Análise de Sistemas",
    desc: "Rotina real em sistemas de saúde, integrações entre bases e código simples de manter.",
    color: "text-sky-400",
    glow: "bg-sky-500/15 border-sky-400/25",
  },
  {
    icon: Shield,
    title: "Segurança de IA & Cloud",
    desc: "Proteção contra Prompt Injection, auditoria de permissões em GCP/Azure e cuidado com LGPD.",
    color: "text-violet-400",
    glow: "bg-violet-500/15 border-violet-400/25",
  },
  {
    icon: Network,
    title: "Redes & Infraestrutura",
    desc: "Mão na massa com FortiGate, pfSense, switches Aruba, VLANs, Active Directory, XCP-ng e Linux.",
    color: "text-indigo-400",
    glow: "bg-indigo-500/15 border-indigo-400/25",
  },
  {
    icon: Database,
    title: "Dados sem Upload",
    desc: "Ferramentas de SQL e BI que rodam no seu próprio navegador, sem enviar planilhas para fora.",
    color: "text-emerald-400",
    glow: "bg-emerald-500/15 border-emerald-400/25",
  },
]

export default function BioSection() {
  return (
    <section className="py-24 px-4 relative" id="about">
      <div className="max-w-6xl mx-auto">
        {/* Real Engineering Impact KPI Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20"
        >
          {IMPACT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl bg-zinc-950/75 border border-white/[0.08] backdrop-blur-xl p-5 hover:border-sky-400/30 transition-colors"
            >
              <div className="text-3xl sm:text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-sky-200 to-sky-400">
                {metric.value}
              </div>
              <div className="text-sm font-medium text-white mt-1.5">
                {metric.label}
              </div>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                {metric.detail}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/25 text-indigo-300 text-xs font-mono uppercase tracking-wider mb-4">
            <UserRound className="w-3.5 h-3.5" />
            Trajetória &amp; Engenharia
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Sobre Mim
          </h2>
        </motion.div>

        {/* Bio + Experience/Education Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Narrative Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 rounded-2xl bg-zinc-950/75 border border-white/[0.08] backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between shadow-xl"
          >
            <div>
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-11 h-11 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400">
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
                  Hoje atuo como <strong className="text-sky-300 font-medium">Analista de Sistemas</strong> na área de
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
                  <strong className="text-emerald-300 font-medium">LGPD</strong>). No tempo livre, crio
                  ferramentas open-source gratuitas para problemas de segurança de IA, cloud, redes e
                  análise de dados — todas sem rastreamento.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-7 pt-5 border-t border-white/[0.07]">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 bg-white/[0.04] border border-white/[0.08] px-3 py-1.5 rounded-full">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                Brasil
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 bg-white/[0.04] border border-white/[0.08] px-3 py-1.5 rounded-full">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                Zero-Trust &amp; LGPD
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 bg-white/[0.04] border border-white/[0.08] px-3 py-1.5 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                Open-Source Builder
              </span>
            </div>
          </motion.div>

          {/* Right Column: Experience + Education */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            {/* Experience Card */}
            <div className="rounded-2xl bg-zinc-950/75 border border-white/[0.08] backdrop-blur-xl p-6 sm:p-7 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">Experiência &amp; Atuação</h3>
              </div>

              <div className="space-y-6 relative before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-emerald-400/60 before:via-sky-400/40 before:to-transparent">
                {EXPERIENCE.map((exp) => (
                  <div key={exp.role} className="pl-7 relative">
                    <span className="w-3.5 h-3.5 rounded-full bg-zinc-950 border-2 border-emerald-400 absolute left-0 top-1" />
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 px-2 py-0.5 rounded">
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
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Card */}
            <div className="rounded-2xl bg-zinc-950/75 border border-white/[0.08] backdrop-blur-xl p-6 sm:p-7 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">Formação Acadêmica</h3>
              </div>

              <div className="space-y-5 relative before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-violet-400/60 before:via-indigo-400/40 before:to-transparent">
                {EDUCATION.map((edu) => (
                  <div key={edu.title} className="pl-7 relative">
                    <span className="w-3.5 h-3.5 rounded-full bg-zinc-950 border-2 border-violet-400 absolute left-0 top-1" />
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-violet-300 bg-violet-500/10 border border-violet-400/25 px-2 py-0.5 rounded">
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
            </div>
          </motion.div>
        </div>

        {/* 4 Core Engineering Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8"
        >
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                className="rounded-2xl bg-zinc-950/75 border border-white/[0.08] hover:border-white/20 backdrop-blur-xl p-5 transition-all hover:-translate-y-1"
              >
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${pillar.glow}`}
                >
                  <Icon className={`w-5 h-5 ${pillar.color}`} />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1.5">{pillar.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{pillar.desc}</p>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

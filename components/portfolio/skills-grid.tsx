"use client"

import { motion } from "framer-motion"
import { ShieldCheck, Network, Code2 } from "lucide-react"
import { SKILL_CATEGORIES } from "@/lib/portfolio-data"

const ACCENT_MAP: Record<
  string,
  { badge: string; border: string; iconBg: string; iconColor: string; Icon: typeof ShieldCheck }
> = {
  cyan: {
    badge: "bg-sky-500/10 text-sky-300 border-sky-400/25",
    border: "hover:border-sky-400/40",
    iconBg: "bg-sky-500/15 border-sky-400/30",
    iconColor: "text-sky-400",
    Icon: ShieldCheck,
  },
  indigo: {
    badge: "bg-indigo-500/10 text-indigo-300 border-indigo-400/25",
    border: "hover:border-indigo-400/40",
    iconBg: "bg-indigo-500/15 border-indigo-400/30",
    iconColor: "text-indigo-400",
    Icon: Network,
  },
  emerald: {
    badge: "bg-emerald-500/10 text-emerald-300 border-emerald-400/25",
    border: "hover:border-emerald-400/40",
    iconBg: "bg-emerald-500/15 border-emerald-400/30",
    iconColor: "text-emerald-400",
    Icon: Code2,
  },
}

const CORE_STACK_PILLS = [
  "Python",
  "TypeScript",
  "Go",
  "Next.js & React",
  "Three.js WebGL",
  "SQL / SQLite WAL",
  "PowerShell",
  "Google Cloud (GCP)",
  "Microsoft Azure",
  "Gemini / AI Studio",
  "Docker & Kubernetes",
  "Terraform & Bicep",
  "FortiGate & pfSense",
  "Switches Aruba & UniFi",
  "Linux & FreeBSD",
  "XCP-ng & Active Directory",
]

export default function SkillsGrid() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {SKILL_CATEGORIES.map((category, catIdx) => {
          const theme = ACCENT_MAP[category.accent] || ACCENT_MAP.cyan
          const Icon = theme.Icon

          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: catIdx * 0.08 }}
              className={`rounded-2xl bg-zinc-950/75 border border-white/[0.08] ${theme.border} backdrop-blur-xl p-6 transition-all shadow-xl`}
            >
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/[0.07]">
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center ${theme.iconBg}`}
                >
                  <Icon className={`w-5 h-5 ${theme.iconColor}`} />
                </div>
                <h3 className="text-base font-semibold text-white">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl bg-white/[0.025] border border-white/[0.06] p-3.5 hover:bg-white/[0.045] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h4 className="text-sm font-semibold text-white">{item.name}</h4>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${theme.badge}`}
                      >
                        {item.level}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Unified Stack Marquee / Pill Bar */}
      <div className="rounded-2xl bg-zinc-950/70 border border-white/[0.07] backdrop-blur-xl p-5 flex flex-wrap items-center justify-center gap-2">
        {CORE_STACK_PILLS.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-sky-500/15 border border-white/[0.08] hover:border-sky-400/35 text-xs font-mono text-zinc-300 hover:text-sky-200 transition-all"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}

"use client"

import { ShieldCheck, Network, Code2 } from "lucide-react"
import { SpotlightCard } from "@/components/ui/spotlight-card"
import { SKILL_CATEGORIES } from "@/lib/portfolio-data"

const ICON_MAP: Record<string, typeof ShieldCheck> = {
  "ai-cloud": ShieldCheck,
  "infra-net": Network,
  "dev-data": Code2,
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
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {SKILL_CATEGORIES.map((category) => {
          const Icon = ICON_MAP[category.id] || Code2

          return (
            <SpotlightCard key={category.id} className="p-6 shadow-xl">
              <div className="relative z-20">
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/[0.08]">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-zinc-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white">{category.title}</h3>
                </div>

                <div className="space-y-3.5">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-xl bg-white/[0.025] border border-white/[0.06] p-3.5 hover:bg-white/[0.045] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <h4 className="text-sm font-semibold text-white">{item.name}</h4>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300">
                          {item.level}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          )
        })}
      </div>

      {/* Unified Stack Pill Bar */}
      <SpotlightCard className="p-5">
        <div className="relative z-20 flex flex-wrap items-center justify-center gap-2">
          {CORE_STACK_PILLS.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-full bg-white/[0.03] hover:bg-white/[0.09] border border-white/[0.08] hover:border-white/25 text-xs font-mono text-zinc-300 hover:text-white transition-all"
            >
              {tech}
            </span>
          ))}
        </div>
      </SpotlightCard>
    </div>
  )
}

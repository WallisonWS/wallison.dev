"use client"

import { SpotlightCard } from "@/components/ui/spotlight-card"
import { SKILL_CATEGORIES } from "@/lib/portfolio-data"

const TITLE_COLOR: Record<string, string> = {
  "ai-cloud": "text-[#EFBE74]",
  "infra-net": "text-[#E2E2E8]",
  "dev-data": "text-[#A6C9FA]",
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {SKILL_CATEGORIES.map((category) => (
          <SpotlightCard
            key={category.id}
            tone="default"
            className="p-6 sm:p-7 flex flex-col gap-5"
          >
            <div className="relative z-20 flex flex-col gap-5 h-full">
              <h3
                className={`font-display text-2xl font-normal border-b border-[#4F4539] pb-3 ${
                  TITLE_COLOR[category.id] || "text-[#E2E2E8]"
                }`}
              >
                {category.title}
              </h3>

              <div className="space-y-4">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="bg-[#0C0E12]/70 border border-[#4F4539]/70 rounded-[2px] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h4 className="text-sm font-semibold text-[#E2E2E8]">{item.name}</h4>
                      <span className="font-mono text-[10px] text-[#EFBE74] uppercase">
                        {item.level}
                      </span>
                    </div>
                    <p className="text-xs text-[#D3C4B4] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      <div className="p-5 bg-[#1A1C20] border border-[#4F4539] rounded-[4px] flex flex-wrap items-center justify-center gap-2">
        {CORE_STACK_PILLS.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 rounded-[2px] bg-[#0C0E12] border border-[#4F4539] hover:border-[#EFBE74] font-mono text-xs text-[#D3C4B4] hover:text-[#EFBE74] transition-colors duration-150"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}

"use client"

import { SpotlightCard } from "@/components/ui/spotlight-card"
import { EDUCATION, EXPERIENCE } from "@/lib/portfolio-data"

export default function BioSection() {
  return (
    <section className="border-b border-[#4F4539] relative" id="about">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5-Column Narrative + Framed Nano Banana Desk Photography */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-mono text-xs font-medium text-[#EFBE74] uppercase tracking-[0.12em]">
              Sobre Mim
            </span>

            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#E2E2E8] leading-[1.16] tracking-tight text-balance">
              Da linha de frente de redes à engenharia de software aberta.
            </h2>

            <div className="space-y-4 text-[15px] text-[#D3C4B4] leading-[1.65]">
              <p>
                Oi! Eu sou o <strong className="text-[#E2E2E8] font-semibold">Wallison Araujo</strong>.
                Comecei resolvendo incidentes reais em redes corporativas, switches Aruba, firewalls
                FortiGate/pfSense, Active Directory e clusters XCP-ng.
              </p>
              <p>
                Hoje atuo como <strong className="text-[#E2E2E8] font-semibold">Analista de Sistemas</strong>{" "}
                em medicina diagnóstica no Brasil, unindo rigor operacional, conformidade{" "}
                <strong className="text-[#E2E2E8] font-semibold">LGPD</strong> e ferramentas open-source
                práticas que qualquer pessoa pode rodar direto no navegador, sem rastreamento.
              </p>
            </div>

            {/* Framed Editorial Desk Photograph (Nano Banana) */}
            <SpotlightCard tone="default" className="group">
              <div className="overflow-hidden border-b border-[#4F4539]">
                <img
                  src="/images/workspace-editorial.jpg"
                  alt="Bancada minimalista de engenharia de software e redes"
                  className="w-full h-64 object-cover brightness-[0.92] contrast-[1.04] transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
              <div className="px-4 py-2.5 flex items-center justify-between relative z-20">
                <span className="font-mono text-[11px] text-[#D3C4B4]">
                  Bancada &amp; Homelab · Brasil
                </span>
                <span className="font-mono text-[11px] text-[#EFBE74]">
                  XCP-ng / Linux
                </span>
              </div>
            </SpotlightCard>
          </div>

          {/* Right 7-Column Asymmetric Bento: Experience + Education + Hardware Macro */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Experience Bento Card */}
            <SpotlightCard tone="default" className="p-6 sm:p-8">
              <div className="relative z-20 flex flex-col gap-5">
                <h3 className="font-display text-2xl font-normal text-[#E2E2E8] border-b border-[#4F4539] pb-3">
                  Experiência
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {EXPERIENCE.map((exp, idx) => (
                    <div key={exp.role} className="flex flex-col gap-2">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-wider ${
                          idx === 0 ? "text-[#EFBE74]" : "text-[#D3C4B4]"
                        }`}
                      >
                        {exp.period}
                      </span>
                      <h4 className="text-base font-semibold text-[#E2E2E8] leading-snug">
                        {exp.role}
                      </h4>
                      <p className="text-xs font-mono text-[#9B8F7F]">{exp.sector}</p>
                      <p className="text-sm text-[#D3C4B4] leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>

            {/* Education Bento Card */}
            <SpotlightCard tone="low" className="p-6 sm:p-8">
              <div className="relative z-20 flex flex-col gap-5">
                <h3 className="font-display text-2xl font-normal text-[#E2E2E8] border-b border-[#4F4539] pb-3">
                  Formação Acadêmica
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {EDUCATION.map((edu, idx) => (
                    <div key={edu.title} className="flex flex-col gap-2">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-wider ${
                          idx === 0 ? "text-[#EFBE74]" : "text-[#D3C4B4]"
                        }`}
                      >
                        {edu.status}
                      </span>
                      <h4 className="text-base font-semibold text-[#E2E2E8] leading-snug">
                        {edu.title}
                      </h4>
                      <p className="text-xs text-[#D3C4B4] leading-relaxed">
                        {edu.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>

            {/* Editorial Craft Macro Photo Banner (Nano Banana) */}
            <SpotlightCard tone="lowest" className="group">
              <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
                <div className="sm:col-span-5 overflow-hidden border-b sm:border-b-0 sm:border-r border-[#4F4539]">
                  <img
                    src="/images/architecture-banner.jpg"
                    alt="Detalhe macro industrial de alumínio anodizado, vidro óptico e latão"
                    className="w-full h-44 sm:h-full object-cover brightness-[0.9] contrast-[1.06] transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-3 relative z-20">
                  <div>
                    <span className="font-mono text-[11px] text-[#EFBE74] uppercase tracking-wider">
                      Princípio de Engenharia
                    </span>
                    <h4 className="font-display text-xl text-[#E2E2E8] mt-1">
                      Privacidade real, zero telemetria e código auditável.
                    </h4>
                    <p className="text-sm text-[#D3C4B4] leading-relaxed mt-2">
                      Todas as 22 aplicações web rodam 100% no cliente (browser-native) — seus logs,
                      planilhas CSV, políticas IAM ou chaves nunca saem da sua máquina.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 font-mono text-[11px] text-[#D3C4B4]">
                    <span className="px-2 py-0.5 bg-[#1E2024] border border-[#4F4539] rounded-[2px]">
                      Local-First
                    </span>
                    <span className="px-2 py-0.5 bg-[#1E2024] border border-[#4F4539] rounded-[2px]">
                      LGPD
                    </span>
                    <span className="px-2 py-0.5 bg-[#1E2024] border border-[#4F4539] rounded-[2px]">
                      Zero Dependências
                    </span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  )
}

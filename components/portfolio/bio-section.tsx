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
              Perfil Profissional
            </span>

            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#E2E2E8] leading-[1.16] tracking-tight text-balance">
              Da infraestrutura crítica à engenharia de software segura.
            </h2>

            <div className="space-y-4 text-[15px] text-[#D3C4B4] leading-[1.65]">
              <p>
                Sou <strong className="text-[#E2E2E8] font-semibold">Wallison Araujo</strong>, Analista
                de Sistemas com origem prática na operação de redes e servidores corporativos. Antes de
                focar em arquitetura de sistemas e desenvolvimento, atuei diretamente com firewalls
                FortiGate e pfSense, switches Aruba, segmentação VLAN, Active Directory e clusters XCP-ng.
              </p>
              <p>
                Hoje trabalho em <strong className="text-[#E2E2E8] font-semibold">medicina diagnóstica</strong>{" "}
                no Brasil — um ambiente onde disponibilidade, integridade dos dados e conformidade com a{" "}
                <strong className="text-[#E2E2E8] font-semibold">LGPD</strong> são inegociáveis. Essa
                vivência ponta a ponta permite alinhar infraestrutura, segurança e código na mesma direção.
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
                      Como eu projeto sistemas
                    </span>
                    <h4 className="font-display text-xl text-[#E2E2E8] mt-1">
                      Segurança por padrão, privacidade real e código auditável.
                    </h4>
                    <p className="text-sm text-[#D3C4B4] leading-relaxed mt-2">
                      Em ambientes corporativos e regulados, menos superfície de ataque significa menos
                      risco. Priorizo arquiteturas local-first, baixo acoplamento e conformidade com a
                      LGPD desde o desenho inicial — sem expor logs, planilhas ou políticas a terceiros.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 font-mono text-[11px] text-[#D3C4B4]">
                    <span className="px-2 py-0.5 bg-[#1E2024] border border-[#4F4539] rounded-[2px]">
                      Security by Design
                    </span>
                    <span className="px-2 py-0.5 bg-[#1E2024] border border-[#4F4539] rounded-[2px]">
                      LGPD
                    </span>
                    <span className="px-2 py-0.5 bg-[#1E2024] border border-[#4F4539] rounded-[2px]">
                      Arquitetura Auditável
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

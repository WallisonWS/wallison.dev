"use client"

import { useState, useMemo } from "react"
import { ExternalLink, Github, ArrowUpRight, Search, ChevronDown, ChevronUp } from "lucide-react"
import { SpotlightCard } from "@/components/ui/spotlight-card"
import {
  ALL_PROJECTS,
  FEATURED_PROJECTS,
  PROFILE,
  type ProjectCategory,
} from "@/lib/portfolio-data"

const FEATURED_IMAGES: Record<string, string> = {
  "headroom-shield": "/images/headroom-shield.webp",
  "cloud-iam-zero-trust": "/images/cloud-iam-zero-trust.webp",
  "aegis-llm-guard": "/images/aegis-llm-guard.webp",
  "sre-osv-sentinel": "/images/sre-osv-sentinel.webp",
}

const FEATURED_META: Record<string, { span: string; domain: string; subtitle: string; height: string }> = {
  "headroom-shield": {
    span: "lg:col-span-7",
    domain: "Segurança de IA",
    subtitle: "v1.1.0 · MCP + SQLite WAL",
    height: "h-60 sm:h-64",
  },
  "cloud-iam-zero-trust": {
    span: "lg:col-span-5",
    domain: "Cloud & Zero-Trust",
    subtitle: "v1.0.0 · Multi-Cloud",
    height: "h-60 sm:h-64",
  },
  "aegis-llm-guard": {
    span: "lg:col-span-5",
    domain: "Segurança de IA",
    subtitle: "v2.0.0 · Python & JS",
    height: "h-56 sm:h-60",
  },
  "sre-osv-sentinel": {
    span: "lg:col-span-7",
    domain: "Cloud, SRE & Dados",
    subtitle: "v1.0.0 · Google SRE + OSV.dev",
    height: "h-56 sm:h-60",
  },
}

const CATEGORY_TABS: Array<{ id: "all" | ProjectCategory; label: string }> = [
  { id: "all", label: "Todos" },
  { id: "ai-security", label: "Segurança de IA" },
  { id: "cloud-infra", label: "Cloud & Zero-Trust" },
  { id: "data-dev", label: "Dados & Engenharia" },
]

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<"all" | ProjectCategory>("all")
  const [query, setQuery] = useState("")
  const [showAllDirectory, setShowAllDirectory] = useState(false)

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ALL_PROJECTS.filter((project) => {
      const matchesCat =
        activeCategory === "all" || project.category === activeCategory
      if (!matchesCat) return false
      if (!q) return true
      const haystack = `${project.title} ${project.name} ${project.summary} ${project.tags.join(" ")}`.toLowerCase()
      return haystack.includes(q)
    })
  }, [activeCategory, query])

  const isFiltered = activeCategory !== "all" || query.trim().length > 0
  const visibleProjects =
    isFiltered || showAllDirectory ? filteredProjects : filteredProjects.slice(0, 9)

  return (
    <>
      {/* Asymmetric 7/5 & 5/7 Featured Projects Bento (Option A) */}
      <section id="projects" className="border-b border-[#4F4539] relative">
        <div className="max-w-[1344px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs font-medium text-[#EFBE74] uppercase tracking-[0.12em]">
                Arquitetura &amp; Entregas em Destaque
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#E2E2E8] tracking-tight">
                Soluções para problemas reais de produção
              </h2>
            </div>
            <a
              href="#diretorio"
              className="font-mono text-xs text-[#EFBE74] hover:underline shrink-0"
            >
              Ver diretório técnico ↓
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {FEATURED_PROJECTS.map((project) => {
              const imgSrc = FEATURED_IMAGES[project.id]
              const meta = FEATURED_META[project.id] || {
                span: "lg:col-span-6",
                domain: "Open Source",
                subtitle: project.version || "LIVE",
                height: "h-60",
              }

              return (
                <SpotlightCard
                  key={project.id}
                  tone="default"
                  className={`${meta.span} group flex flex-col`}
                >
                  <div className={`overflow-hidden border-b border-[#4F4539] bg-[#0C0E12] ${meta.height}`}>
                    {imgSrc && (
                      <img
                        src={imgSrc}
                        alt={project.title}
                        width={1120}
                        height={630}
                        decoding="async"
                        className="w-full h-full object-cover object-center brightness-[0.92] contrast-[1.04] transition-transform duration-500 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                    )}
                  </div>

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5 relative z-20">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-[#EFBE74] tabular-nums">
                          {meta.subtitle}
                        </span>
                        <span className="font-mono text-xs text-[#D3C4B4]">
                          {meta.domain}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-normal text-[#E2E2E8] tracking-tight">
                        {project.title}
                      </h3>

                      <p className="text-[15px] text-[#D3C4B4] leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex flex-col gap-4 pt-4 border-t border-[#4F4539]/70">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-[2px] bg-[#0C0E12] border border-[#4F4539] font-mono text-[11px] text-[#D3C4B4]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3">
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-[#EFBE74] text-[#432C00] hover:bg-[#C89B54] font-mono text-xs font-semibold uppercase tracking-wider transition-colors duration-150"
                          >
                            Abrir Studio
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-[#282A2E] border border-[#4F4539] hover:border-[#EFBE74] text-[#E2E2E8] hover:text-[#EFBE74] font-mono text-xs transition-colors duration-150"
                        >
                          <Github className="w-3.5 h-3.5" />
                          Repositório
                        </a>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Searchable 24-Project Directory (Option A) */}
      <section id="diretorio" className="border-b border-[#4F4539] relative">
        <div className="max-w-[1344px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20">
          <div className="flex flex-col gap-6 mb-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-medium text-[#EFBE74] uppercase tracking-[0.12em] block mb-2">
                  Laboratório &amp; Código Aberto
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#E2E2E8] tracking-tight">
                  Diretório Técnico &amp; Ferramentas
                </h2>
              </div>

              <div className="relative w-full lg:w-80">
                <Search className="w-4 h-4 text-[#9B8F7F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar ferramenta ou tag..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-[4px] bg-[#0C0E12] border border-[#4F4539] focus:border-[#EFBE74] focus:outline-none text-sm text-[#E2E2E8] placeholder:text-[#9B8F7F] transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORY_TABS.map((tab) => {
                const active = activeCategory === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-4 py-1.5 rounded-[4px] font-mono text-xs uppercase tracking-wider transition-colors duration-150 ${
                      active
                        ? "bg-[#EFBE74] text-[#432C00] font-semibold"
                        : "bg-[#1E2024] text-[#D3C4B4] border border-[#4F4539] hover:border-[#EFBE74]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <p className="text-center text-sm text-[#9B8F7F] py-10 font-mono">
              Nenhum projeto encontrado para &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {visibleProjects.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#1E2024] border border-[#4F4539] hover:border-[#EFBE74] rounded-[4px] p-4 flex flex-col justify-between gap-3 transition-colors duration-150"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <h3 className="text-base font-semibold text-[#E2E2E8]">
                          {item.title}
                        </h3>
                        <span className="font-mono text-[10px] text-[#EFBE74] uppercase">
                          {item.demoUrl ? "LIVE" : "REPO"}
                        </span>
                      </div>
                      <p className="text-xs text-[#D3C4B4] leading-relaxed line-clamp-3">
                        {item.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#4F4539]/60 font-mono text-[11px]">
                      {item.demoUrl ? (
                        <a
                          href={item.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#EFBE74] hover:underline"
                        >
                          Abrir App
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-[#9B8F7F]">CLI / Monorepo</span>
                      )}
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#D3C4B4] hover:text-[#E2E2E8] transition-colors"
                      >
                        <Github className="w-3 h-3" />
                        GitHub
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {!isFiltered && filteredProjects.length > 9 && (
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    aria-expanded={showAllDirectory}
                    onClick={() => setShowAllDirectory((prev) => !prev)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#1E2024] border border-[#4F4539] hover:border-[#EFBE74] text-[#E2E2E8] hover:text-[#EFBE74] font-mono text-xs uppercase tracking-wider transition-colors duration-150"
                  >
                    {showAllDirectory ? (
                      <>
                        Recolher diretório
                        <ChevronUp className="w-3.5 h-3.5 text-[#EFBE74]" />
                      </>
                    ) : (
                      <>
                        Expandir diretório completo
                        <ChevronDown className="w-3.5 h-3.5 text-[#EFBE74]" />
                      </>
                    )}
                  </button>
                </div>
              )}
            </>
          )}

          {/* Cross-link Banner to Full-Screen 3D Hub */}
          <div className="mt-8 p-6 bg-[#1A1C20] border border-[#4F4539] rounded-[4px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-base font-semibold text-[#E2E2E8]">
                Quer navegar pelos projetos em 3D em tela cheia?
              </p>
              <p className="text-sm text-[#D3C4B4] mt-0.5">
                O Hub 3D em Three.js reúne os projetos em órbita interativa, com suporte a PT-BR e inglês.
              </p>
            </div>
            <a
              href={PROFILE.hub3d}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#EFBE74] hover:bg-[#C89B54] text-[#432C00] font-mono text-xs font-semibold uppercase tracking-wider shrink-0 transition-colors"
            >
              Abrir Hub 3D ↗
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

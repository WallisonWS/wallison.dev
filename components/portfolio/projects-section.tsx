"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import {
  ExternalLink,
  Github,
  Search,
  Shield,
  Cloud,
  Database,
  Sparkles,
  ArrowUpRight,
  Layers,
} from "lucide-react"
import {
  ALL_PROJECTS,
  FEATURED_PROJECTS,
  PROFILE,
  type ProjectCategory,
} from "@/lib/portfolio-data"

const FEATURED_IMAGES: Record<string, string> = {
  "headroom-shield": "/images/headroom-shield.jpg",
  "cloud-iam-zero-trust": "/images/cloud-iam-zero-trust.jpg",
  "aegis-llm-guard": "/images/aegis-llm-guard.jpg",
  "sre-osv-sentinel": "/images/sre-osv-sentinel.svg",
}

const CATEGORY_TABS: Array<{
  id: "all" | ProjectCategory
  label: string
  icon: typeof Layers
}> = [
  { id: "all", label: "Todos (24)", icon: Layers },
  { id: "ai-security", label: "Segurança de IA (8)", icon: Shield },
  { id: "cloud-infra", label: "Cloud & Zero-Trust (9)", icon: Cloud },
  { id: "data-dev", label: "Dados & Dev (7)", icon: Database },
]

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<"all" | ProjectCategory>("all")
  const [query, setQuery] = useState("")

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

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-300 text-xs font-mono uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Código Aberto · Sem Rastreamento
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            O que eu tenho{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400">
              construído
            </span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Ferramentas que nasceram de problemas reais no trabalho e nos estudos — todas gratuitas, abertas no GitHub e rodando direto no seu navegador.
          </p>
        </motion.div>

        {/* 4 Flagship Bento Cards with Bespoke Gemini-Generated Visuals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {FEATURED_PROJECTS.map((project, idx) => {
            const imgSrc = FEATURED_IMAGES[project.id]
            const accent = project.accent || "#38bdf8"

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group relative rounded-2xl bg-zinc-950/75 border border-white/[0.08] hover:border-white/20 backdrop-blur-xl overflow-hidden transition-all duration-300 flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
              >
                {/* Visual Artwork Banner */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-zinc-900">
                  {imgSrc && (
                    <img
                      src={imgSrc}
                      alt={project.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/35 to-transparent" />
                  <div
                    className="absolute top-3.5 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-950/80 border border-white/15 backdrop-blur-md text-[11px] font-mono"
                    style={{ color: accent }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: accent }}
                    />
                    {project.version || "LIVE"}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-xl font-semibold text-white group-hover:text-sky-300 transition-colors">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[11px] text-zinc-500 shrink-0">
                      {project.name}
                    </span>
                  </div>

                  <p className="text-sm text-zinc-400 leading-relaxed mb-5 flex-1">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2.5 pt-4 border-t border-white/[0.07]">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-semibold transition-colors"
                      >
                        Abrir Studio
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-200 text-xs font-medium transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      Repositório
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Full Searchable 24-Project Directory */}
        <div className="rounded-2xl bg-zinc-950/75 border border-white/[0.08] backdrop-blur-xl p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xl font-semibold text-white">
                {`Diretório Completo (${ALL_PROJECTS.length} Ferramentas & Repositórios)`}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Filtre por categoria ou pesquise por tecnologia, protocolo ou caso de uso.
              </p>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar SQL, GCP, FortiGate, OWASP, PIX..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900/90 border border-white/10 focus:border-sky-400/60 focus:outline-none text-sm text-white placeholder:text-zinc-500 transition-colors"
              />
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {CATEGORY_TABS.map((tab) => {
              const Icon = tab.icon
              const active = activeCategory === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-mono transition-all ${
                    active
                      ? "bg-sky-500/20 text-sky-300 border border-sky-400/40"
                      : "bg-white/[0.03] text-zinc-400 hover:text-white border border-white/[0.07]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Project Grid */}
          {filteredProjects.length === 0 ? (
            <p className="text-center text-sm text-zinc-500 py-10 font-mono">
              Nenhum projeto encontrado para &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProjects.map((item) => (
                <div
                  key={item.id}
                  className="group rounded-xl bg-white/[0.025] hover:bg-white/[0.05] border border-white/[0.07] hover:border-sky-400/35 p-4 transition-all flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h4 className="text-sm font-semibold text-white group-hover:text-sky-300 transition-colors">
                        {item.title}
                      </h4>
                      <span className="text-[10px] font-mono text-zinc-500">
                        {item.demoUrl ? "LIVE" : "REPO"}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">
                      {item.summary}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex flex-wrap gap-1">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-white/[0.06] text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-white/[0.06]">
                      {item.demoUrl && (
                        <a
                          href={item.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-sky-300 hover:text-sky-200 transition-colors"
                        >
                          Abrir App
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 hover:text-white transition-colors ml-auto"
                      >
                        <Github className="w-3 h-3" />
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Cross-link Banner to Interactive 3D Hub */}
          <div className="mt-8 pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">
                Quer navegar pelos projetos em 3D em tela cheia?
              </p>
              <p className="text-xs text-zinc-400 mt-0.5">
                O Hub 3D em Three.js reúne os projetos em órbita interativa, com suporte a PT-BR e inglês.
              </p>
            </div>
            <a
              href={PROFILE.hub3d}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-white text-xs font-semibold shrink-0 transition-all shadow-lg shadow-sky-500/20"
            >
              Abrir Hub 3D em Three.js
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

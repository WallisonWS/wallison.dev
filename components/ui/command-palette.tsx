"use client"

import { useEffect, useMemo, useRef, useState, useCallback } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  Search,
  FileText,
  Layers,
  Copy,
  Check,
  Sparkles,
  Box,
  ArrowRight,
  ExternalLink,
  Figma,
  Github,
  Linkedin,
} from "lucide-react"
import { ALL_PROJECTS, PROFILE } from "@/lib/portfolio-data"

interface CommandItem {
  id: string
  group: "recruiter" | "navigation" | "projects"
  title: string
  subtitle?: string
  badge: string
  badgeTone?: "brass" | "sky" | "stone"
  keywords: string
  icon: "cv" | "figjam" | "figma" | "copy" | "ai" | "hub3d" | "nav" | "project" | "linkedin" | "github"
  action: () => void
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)
  const [copiedNotice, setCopiedNotice] = useState(false)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const scrollToSection = useCallback((id: string) => {
    setIsOpen(false)
    const el = document.getElementById(id)
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 68,
        behavior: "smooth",
      })
    }
  }, [])

  const openUrl = useCallback((url: string) => {
    setIsOpen(false)
    window.open(url, "_blank", "noopener,noreferrer")
  }, [])

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedNotice(true)
      setTimeout(() => setCopiedNotice(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }, [])

  const commands = useMemo<CommandItem[]>(() => {
    const recruiterItems: CommandItem[] = [
      {
        id: "download-cv",
        group: "recruiter",
        title: "Baixar Currículo Executivo (PDF)",
        subtitle: "Resumo A4 ATS-friendly com experiência, arquitetura e stack",
        badge: "PDF · A4",
        badgeTone: "brass",
        keywords: "cv curriculo resume pdf baixar download empresa vaga",
        icon: "cv",
        action: () => openUrl(PROFILE.cvPdfUrl),
      },
      {
        id: "open-figjam",
        group: "recruiter",
        title: "Abrir Diagramas de Arquitetura & Sequência (FigJam)",
        subtitle: "Fluxo Zero-Trust, Cloud IAM e proteção LGPD/PII em LLMs",
        badge: "FIGJAM ↗",
        badgeTone: "sky",
        keywords: "figma figjam diagrama arquitetura sequencia zero-trust",
        icon: "figjam",
        action: () => openUrl(PROFILE.figjamArchitecture),
      },
      {
        id: "open-figma-ds",
        group: "recruiter",
        title: "Inspecionar Design System & Tokens (Figma)",
        subtitle: "Variáveis semânticas, estilos tipográficos e specimen Brutalist Cinema",
        badge: "FIGMA DS ↗",
        badgeTone: "stone",
        keywords: "figma design system tokens variaveis ui",
        icon: "figma",
        action: () => openUrl(PROFILE.figmaDesignSystem),
      },
      {
        id: "copy-email",
        group: "recruiter",
        title: copiedNotice
          ? "E-mail copiado para a área de transferência"
          : `Copiar e-mail direto (${PROFILE.email})`,
        subtitle: "Contato rápido para oportunidades e conversas técnicas",
        badge: copiedNotice ? "COPIADO" : "COPIAR",
        badgeTone: "brass",
        keywords: "email contato copiar wallisonoficial85 recrutador",
        icon: "copy",
        action: () => void handleCopyEmail(),
      },
      {
        id: "open-gemini",
        group: "recruiter",
        title: "Abrir Assistente Gemini (Google AI Studio)",
        subtitle: "Tire dúvidas sobre diferencial técnico, stack e projetos",
        badge: "AI STUDIO",
        badgeTone: "brass",
        keywords: "gemini ia assistente chat google ai studio perguntar",
        icon: "ai",
        action: () => {
          setIsOpen(false)
          window.dispatchEvent(new CustomEvent("wallison:open-chat"))
        },
      },
      {
        id: "open-hub3d",
        group: "recruiter",
        title: "Abrir Hub 3D Interativo em Tela Cheia (Three.js)",
        subtitle: "Navegação espacial WebGL com shaders GLSL em PT-BR e EN",
        badge: "THREE.JS ↗",
        badgeTone: "sky",
        keywords: "hub 3d threejs webgl tela cheia",
        icon: "hub3d",
        action: () => openUrl(PROFILE.hub3d),
      },
      {
        id: "open-linkedin",
        group: "recruiter",
        title: "Abrir perfil no LinkedIn (osintpaw)",
        badge: "LINKEDIN ↗",
        badgeTone: "stone",
        keywords: "linkedin perfil osintpaw carreira",
        icon: "linkedin",
        action: () => openUrl(PROFILE.linkedin),
      },
      {
        id: "open-github",
        group: "recruiter",
        title: "Abrir repositórios no GitHub (@WallisonWS)",
        badge: "GITHUB ↗",
        badgeTone: "stone",
        keywords: "github repositorios codigo open source",
        icon: "github",
        action: () => openUrl(PROFILE.github),
      },
    ]

    const navItems: CommandItem[] = [
      {
        id: "nav-architecture",
        group: "navigation",
        title: "Ir para Arquitetura, Lentes & Pipeline Zero-Trust",
        badge: "#architecture",
        badgeTone: "brass",
        keywords: "arquitetura lentes empresas pipeline estudos de caso",
        icon: "nav",
        action: () => scrollToSection("architecture"),
      },
      {
        id: "nav-about",
        group: "navigation",
        title: "Ir para Perfil Profissional, Experiência & Formação",
        badge: "#about",
        badgeTone: "stone",
        keywords: "sobre mim experiencia formacao medicina diagnostica",
        icon: "nav",
        action: () => scrollToSection("about"),
      },
      {
        id: "nav-projects",
        group: "navigation",
        title: "Ir para Projetos em Destaque & Diretório Técnico",
        badge: "#projects",
        badgeTone: "stone",
        keywords: "projetos destaque headroom cloud iam aegis sre",
        icon: "nav",
        action: () => scrollToSection("projects"),
      },
      {
        id: "nav-skills",
        group: "navigation",
        title: "Ir para Stack & Competências Técnicas",
        badge: "#skills",
        badgeTone: "stone",
        keywords: "skills stack python typescript go fortigate gcp azure",
        icon: "nav",
        action: () => scrollToSection("skills"),
      },
      {
        id: "nav-contact",
        group: "navigation",
        title: "Ir para Contato & Oportunidades",
        badge: "#contact",
        badgeTone: "stone",
        keywords: "contato mensagem formulario vaga",
        icon: "nav",
        action: () => scrollToSection("contact"),
      },
    ]

    const projectItems: CommandItem[] = ALL_PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: "projects",
      title: project.title,
      subtitle: project.summary,
      badge: project.demoUrl ? "LIVE ↗" : "REPO ↗",
      badgeTone: project.demoUrl ? "brass" : "stone",
      keywords: `${project.title} ${project.name} ${project.tags.join(" ")} ${project.summary}`.toLowerCase(),
      icon: "project",
      action: () => openUrl(project.demoUrl || project.repoUrl),
    }))

    return [...recruiterItems, ...navItems, ...projectItems]
  }, [copiedNotice, handleCopyEmail, openUrl, scrollToSection])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) {
      return commands.filter((c) => c.group !== "projects").slice(0, 10)
    }
    return commands
      .filter((c) => `${c.title} ${c.subtitle || ""} ${c.keywords}`.toLowerCase().includes(q))
      .slice(0, 12)
  }, [commands, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query, isOpen])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setIsOpen((prev) => !prev)
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault()
        setIsOpen(false)
      }
    }

    const onOpenEvent = () => setIsOpen(true)

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("wallison:open-command-palette", onOpenEvent)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("wallison:open-command-palette", onOpenEvent)
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      setQuery("")
      const t = setTimeout(() => inputRef.current?.focus(), 40)
      return () => clearTimeout(t)
    }
  }, [isOpen])

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0))
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault()
      filtered[activeIndex].action()
    }
  }

  const renderIcon = (kind: CommandItem["icon"]) => {
    switch (kind) {
      case "cv":
        return <FileText className="w-4 h-4 text-[#EFBE74] shrink-0" />
      case "figjam":
        return <Layers className="w-4 h-4 text-[#A6C9FA] shrink-0" />
      case "figma":
        return <Figma className="w-4 h-4 text-[#D3C4B4] shrink-0" />
      case "copy":
        return copiedNotice ? (
          <Check className="w-4 h-4 text-[#EFBE74] shrink-0" />
        ) : (
          <Copy className="w-4 h-4 text-[#EFBE74] shrink-0" />
        )
      case "ai":
        return <Sparkles className="w-4 h-4 text-[#EFBE74] shrink-0" />
      case "hub3d":
        return <Box className="w-4 h-4 text-[#A6C9FA] shrink-0" />
      case "linkedin":
        return <Linkedin className="w-4 h-4 text-[#D3C4B4] shrink-0" />
      case "github":
        return <Github className="w-4 h-4 text-[#D3C4B4] shrink-0" />
      case "project":
        return <ExternalLink className="w-4 h-4 text-[#EFBE74] shrink-0" />
      default:
        return <ArrowRight className="w-4 h-4 text-[#9B8F7F] shrink-0" />
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Paleta de comandos do portfólio"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleListKeyDown}
            className="w-full max-w-[680px] bg-[#0C0E12] border border-[#EFBE74] rounded-[4px] overflow-hidden shadow-2xl"
          >
            {/* Search input header */}
            <div className="flex items-center gap-3 px-5 py-4 bg-[#1E2024] border-b border-[#4F4539]">
              <Search className="w-4 h-4 text-[#EFBE74] shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar seção, projeto, currículo PDF, FigJam ou comando..."
                className="flex-1 bg-transparent text-sm text-[#E2E2E8] placeholder:text-[#9B8F7F] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-2 py-0.5 rounded-[2px] bg-[#0C0E12] border border-[#4F4539] font-mono text-[10px] text-[#9B8F7F] hover:text-[#E2E2E8]"
              >
                ESC
              </button>
            </div>

            {/* Results list */}
            <div className="max-h-[55vh] overflow-y-auto p-3 space-y-1.5">
              <div className="px-2 py-1 font-mono text-[10px] text-[#9B8F7F] uppercase tracking-[0.12em]">
                {query.trim()
                  ? "Resultados encontrados"
                  : "Ações rápidas para recrutadores & engenharia"}
              </div>

              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center font-mono text-xs text-[#9B8F7F]">
                  Nenhum comando ou ferramenta encontrado para &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const selected = idx === activeIndex
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      className={`w-full text-left flex items-center justify-between gap-4 px-4 py-3 rounded-[4px] border transition-colors duration-100 ${
                        selected
                          ? "bg-[#282A2E] border-[#EFBE74]"
                          : "bg-[#1E2024]/70 border-[#4F4539]/70 hover:border-[#EFBE74]/60"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {renderIcon(item.icon)}
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[#E2E2E8] truncate">
                            {item.title}
                          </div>
                          {item.subtitle && (
                            <div className="text-xs text-[#D3C4B4] truncate mt-0.5">
                              {item.subtitle}
                            </div>
                          )}
                        </div>
                      </div>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wider shrink-0 ${
                          item.badgeTone === "brass"
                            ? "text-[#EFBE74]"
                            : item.badgeTone === "sky"
                              ? "text-[#A6C9FA]"
                              : "text-[#9B8F7F]"
                        }`}
                      >
                        {item.badge}
                      </span>
                    </button>
                  )
                })
              )}
            </div>

            {/* Footer legend */}
            <div className="flex items-center justify-between px-5 py-2.5 bg-[#1E2024] border-t border-[#4F4539] font-mono text-[10px] uppercase tracking-wider">
              <span className="text-[#9B8F7F]">↑↓ NAVEGAR · ↵ EXECUTAR · ESC FECHAR</span>
              <span className="text-[#EFBE74]">WALLISON.DEV // CMD+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

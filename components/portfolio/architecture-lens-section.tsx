"use client"

import { useState } from "react"
import { ExternalLink, Layers, Figma, Command } from "lucide-react"
import { SpotlightCard } from "@/components/ui/spotlight-card"
import { PROFILE } from "@/lib/portfolio-data"

interface PipelineStage {
  id: string
  step: string
  badge: string
  badgeTone: "sky" | "brass"
  title: string
  summary: string
  stack: string
  telemetry: string
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "edge",
    step: "01 · Borda",
    badge: "ZERO-TRUST",
    badgeTone: "sky",
    title: "FortiGate & VLANs",
    summary:
      "Segmentação corporativa, VPN IPsec/SSL, inspeção de tráfego e isolamento entre redes clínicas e servidores.",
    stack: "FORTIGATE · PFSENSE · ARUBA",
    telemetry:
      "Menor privilégio em borda de rede, isolamento lateral por VLANs e diagnóstico direto via CLI.",
  },
  {
    id: "ops",
    step: "02 · Operação",
    badge: "SLA & LGPD",
    badgeTone: "brass",
    title: "Sistemas & SQL",
    summary:
      "Sustentação de sistemas diagnósticos, integridade relacional, Active Directory e virtualização XCP-ng/Linux.",
    stack: "SQL · AD · XCP-NG · LINUX",
    telemetry:
      "Continuidade operacional em medicina diagnóstica com consistência de dados e governança LGPD.",
  },
  {
    id: "ai-sec",
    step: "03 · Defesa IA",
    badge: "OWASP LLM",
    badgeTone: "sky",
    title: "Headroom & Aegis",
    summary:
      "Escudo contra Prompt Injection, cofre reversível PII/LGPD, compressão de tokens e cache CCR em SQLite WAL.",
    stack: "PYTHON · MCP · GEMINI API",
    telemetry:
      "60–95% menos tokens em JSON/logs/RAG com sanitização pré-LLM e proteção de ferramentas MCP.",
  },
  {
    id: "cloud-sre",
    step: "04 · Cloud SRE",
    badge: "SECOPS",
    badgeTone: "brass",
    title: "IAM & Supply Chain",
    summary:
      "Auditoria GCP/Azure/AWS com detecções Sentinel KQL, YARA-L 2.0, alertas SLO PromQL e scanner Google OSV.dev.",
    stack: "GCP · AZURE · TERRAFORM",
    telemetry:
      "Detecção proativa de escalação de privilégios multi-cloud e rastreamento de CVEs em dependências.",
  },
]

interface RoleLens {
  id: string
  tabLabel: string
  eyebrow: string
  headline: string
  summary: string
  tags: Array<{ label: string; tone: "brass" | "stone" | "sky" }>
  pillars: Array<{
    eyebrow: string
    eyebrowTone: "brass" | "sky" | "stone"
    title: string
    description: string
  }>
}

const ROLE_LENSES: RoleLens[] = [
  {
    id: "systems-data",
    tabLabel: "01 · Analista de Sistemas & Dados",
    eyebrow: "Atuação em Produção Crítica",
    headline: "Sistemas clínicos, integridade SQL e conformidade LGPD sem improviso",
    summary:
      "Atuo na sustentação, integração e evolução de sistemas de medicina diagnóstica. Trago clareza técnica entre negócio, banco de dados e infraestrutura — reduzindo incidentes recorrentes e garantindo rastreabilidade de ponta a ponta.",
    tags: [
      { label: "SQL & SQLite WAL", tone: "brass" },
      { label: "Integrações & APIs", tone: "stone" },
      { label: "LGPD by Design", tone: "sky" },
    ],
    pillars: [
      {
        eyebrow: "Diagnóstico de Causa Raiz",
        eyebrowTone: "brass",
        title: "Leitura completa da pilha: da query lenta ao pacote barrado no firewall",
        description:
          "Elimina o ping-pong entre desenvolvimento e infraestrutura, acelerando resolução de incidentes e destravando integrações entre sistemas legados e modernos.",
      },
      {
        eyebrow: "Governança & Privacidade",
        eyebrowTone: "sky",
        title: "Fluxos auditáveis e proteção de dados sensíveis em ambientes regulados",
        description:
          "Aplicação prática de controles de acesso, mascaramento PII/LGPD e automação documentada para reduzir erro humano e risco de exposição.",
      },
      {
        eyebrow: "Engenharia Aplicada",
        eyebrowTone: "stone",
        title: "Automação em Python, TypeScript, Go e PowerShell focada em operação real",
        description:
          "Substitui rotinas manuais frágeis por CLIs, validadores e interfaces internas rápidas que a equipe consegue operar e auditar no dia a dia.",
      },
    ],
  },
  {
    id: "infra-zerotrust",
    tabLabel: "02 · Infraestrutura & Zero-Trust",
    eyebrow: "Operação de Redes & Servidores",
    headline: "Segmentação corporativa, hardening e disponibilidade previsível",
    summary:
      "Base construída na linha de frente de TI corporativa sustentando firewalls FortiGate e pfSense, switches Aruba, VLANs, Active Directory, redes Wi-Fi UniFi, virtualização XCP-ng e servidores Linux/FreeBSD.",
    tags: [
      { label: "FortiGate & pfSense", tone: "brass" },
      { label: "Aruba · VLANs · AD", tone: "stone" },
      { label: "XCP-ng & Linux", tone: "sky" },
    ],
    pillars: [
      {
        eyebrow: "Perímetro & Segmentação",
        eyebrowTone: "brass",
        title: "Arquitetura Zero-Trust aplicada em firewalls, SD-WAN, VPN e VLANs",
        description:
          "Isolamento real entre redes críticas, usuários e dispositivos, políticas de menor privilégio e diagnóstico direto via CLI e análise de tráfego.",
      },
      {
        eyebrow: "Virtualização & Continuidade",
        eyebrowTone: "sky",
        title: "Servidores Linux/FreeBSD, hipervisores XCP-ng e rotinas de backup testadas",
        description:
          "Foco em continuidade operacional, snapshots controlados, hardening de serviços e documentação técnica viva para resposta rápida a incidentes.",
      },
      {
        eyebrow: "NetDevOps & Automação",
        eyebrowTone: "stone",
        title: "Scripts auditáveis e padronização de ambientes Windows, AD e Linux",
        description:
          "Automação de auditorias TLS/headers, validação de configurações e inventário via PowerShell e Python para eliminar gargalos operacionais.",
      },
    ],
  },
  {
    id: "cloud-aisec",
    tabLabel: "03 · Cloud, SRE & Segurança de IA",
    eyebrow: "Engenharia Moderna & Defesa LLM",
    headline: "IAM multi-cloud, alertas SRE e proteção prática para fluxos com LLMs",
    summary:
      "Uno segurança defensiva em Google Cloud (GCP) e Microsoft Azure com práticas SRE e mitigação de ameaças em IA generativa — de Prompt Injection e Tool-Poisoning em servidores MCP até proteção de PII antes da API.",
    tags: [
      { label: "GCP & Azure IAM", tone: "brass" },
      { label: "OWASP LLM & MCP", tone: "stone" },
      { label: "SRE SLO & Terraform", tone: "sky" },
    ],
    pillars: [
      {
        eyebrow: "Segurança em IA & Agentes",
        eyebrowTone: "brass",
        title: "Defesa em camadas contra Prompt Injection, vazamento PII e ataques MCP",
        description:
          "Implementação de compressão de contexto com cofre reversível LGPD, validação de servidores MCP por pinning SHA-256 e sanitização de bases RAG.",
      },
      {
        eyebrow: "Cloud Multi-IAM & SecOps",
        eyebrowTone: "sky",
        title: "Detecção de escalação de privilégios e regras prontas para SOC",
        description:
          "Auditoria de permissões em GCP, Azure Entra/RBAC e AWS com exportação direta para Microsoft Sentinel KQL, Google SecOps YARA-L 2.0, Bicep e Terraform.",
      },
      {
        eyebrow: "Confiabilidade & Supply Chain",
        eyebrowTone: "stone",
        title: "Alertas SLO padrão Google SRE e rastreamento de CVEs em dependências",
        description:
          "Modelagem multi-window / multi-burn-rate em PromQL combinada a verificação contínua via API Google OSV.dev e análise SAST com saída SARIF.",
      },
    ],
  },
]

const ARCHITECTURE_CASES = [
  {
    tag: "Case 01 · AI Security",
    project: "Headroom Shield",
    title: "Custo de contexto e vazamento PII em fluxos LLM",
    problem:
      "Payloads JSON, logs e documentos RAG inflam faturas de API e expõem dados sensíveis e vetores de Prompt Injection.",
    decision:
      "Pipeline Stage-0 OWASP + cofre reversível LGPD local, compressão estrutural sem dependências, cache CCR em SQLite WAL e servidor MCP isolado.",
    impact:
      "Redução de 60–95% no volume de tokens mantendo recuperabilidade dos registros e privacidade antes da chamada ao modelo.",
    repoUrl: "https://github.com/WallisonWS/headroom-shield",
  },
  {
    tag: "Case 02 · Cloud IAM",
    project: "Cloud IAM Zero-Trust",
    title: "Privilégios excessivos e blind spots entre nuvens",
    problem:
      "Políticas IAM fragmentadas entre GCP, Microsoft Azure e AWS dificultam enxergar rotas de escalação de privilégio e gerar detecções úteis para o SOC.",
    decision:
      "Motor de auditoria local-first que avalia grafos de permissão sem upload de credenciais e traduz achados em artefatos prontos para produção.",
    impact:
      "Exportação imediata de regras Microsoft Sentinel KQL, Google SecOps YARA-L 2.0 e correções em Azure Bicep e Terraform.",
    repoUrl: "https://github.com/WallisonWS/cloud-iam-zero-trust",
  },
  {
    tag: "Case 03 · Infra & SRE",
    project: "Zero-Trust & OSV",
    title: "Segmentação corporativa e risco em dependências",
    problem:
      "Redes planas, alertas ruidosos e bibliotecas vulneráveis na cadeia de suprimentos elevam o risco operacional em ambientes críticos.",
    decision:
      "Segmentação estrita em VLANs (FortiGate/pfSense/Aruba) combinada a alertas SLO multi-burn-rate (PromQL) e checagem ao vivo via API Google OSV.dev.",
    impact:
      "Menor superfície de ataque lateral, alertas orientados a orçamento de erro e detecção rápida de CVEs em npm, PyPI, Go e Flutter.",
    repoUrl: "https://github.com/WallisonWS/sre-osv-sentinel",
  },
] as const

export default function ArchitectureLensSection() {
  const [activeLensId, setActiveLensId] = useState<string>(ROLE_LENSES[0].id)
  const [activeStageId, setActiveStageId] = useState<string>(PIPELINE_STAGES[0].id)
  const activeLens = ROLE_LENSES.find((lens) => lens.id === activeLensId) || ROLE_LENSES[0]
  const activeStage = PIPELINE_STAGES.find((s) => s.id === activeStageId) || PIPELINE_STAGES[0]

  return (
    <section id="architecture" className="border-b border-[#4F4539] relative">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 space-y-14">
        {/* Part 0: Interactive Live Zero-Trust Pipeline (Subframe Page 2) */}
        <div className="space-y-6 border-b border-[#4F4539] pb-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="font-mono text-xs font-medium text-[#EFBE74] uppercase tracking-[0.12em] block">
                Telemetria Interativa · Zero-Trust
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#E2E2E8] tracking-tight">
                Fluxo de Engenharia Ponta a Ponta
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("wallison:open-command-palette"))}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[4px] bg-[#0C0E12] border border-[#4F4539] hover:border-[#EFBE74] font-mono text-[11px] text-[#EFBE74] uppercase tracking-wider transition-colors"
              >
                <Command className="w-3 h-3" />
                Atalho Rápido · Ctrl + K
              </button>
              <a
                href={PROFILE.figmaDesignSystem}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[4px] bg-[#1E2024] border border-[#4F4539] hover:border-[#EFBE74] font-mono text-[11px] text-[#D3C4B4] hover:text-[#EFBE74] uppercase tracking-wider transition-colors"
              >
                <Figma className="w-3 h-3 text-[#EFBE74]" />
                Design System (Figma) ↗
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PIPELINE_STAGES.map((stage) => {
              const active = stage.id === activeStage.id
              return (
                <button
                  key={stage.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveStageId(stage.id)}
                  className={`text-left flex flex-col justify-between gap-4 rounded-[4px] border p-5 transition-colors duration-150 ${
                    active
                      ? "bg-[#1E2024] border-[#EFBE74]"
                      : "bg-[#0C0E12] border-[#4F4539] hover:border-[#EFBE74]/70"
                  }`}
                >
                  <div className="w-full flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
                    <span className={active ? "text-[#EFBE74] font-semibold" : "text-[#D3C4B4]"}>
                      {stage.step}
                    </span>
                    <span className={stage.badgeTone === "sky" ? "text-[#A6C9FA]" : "text-[#EFBE74]"}>
                      {stage.badge}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl font-normal text-[#E2E2E8] leading-snug">
                      {stage.title}
                    </h3>
                    <p className="text-xs text-[#D3C4B4] leading-relaxed">{stage.summary}</p>
                  </div>

                  <span className="font-mono text-[10px] text-[#9B8F7F] uppercase tracking-wider pt-2 border-t border-[#4F4539]/60 w-full">
                    {stage.stack}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Active Pipeline Stage Telemetry Strip */}
          <div className="px-5 py-3.5 rounded-[4px] bg-[#0C0E12] border border-[#4F4539] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-2 h-2 rounded-full bg-[#EFBE74] animate-pulse shrink-0" />
              <span className="font-mono text-[11px] text-[#EFBE74] uppercase tracking-wider shrink-0">
                {activeStage.step}
              </span>
              <span className="text-sm text-[#E2E2E8] truncate sm:whitespace-normal">
                {activeStage.telemetry}
              </span>
            </div>
            <a
              href={PROFILE.figjamArchitecture}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] text-[#A6C9FA] hover:underline uppercase tracking-wider shrink-0"
            >
              Ver Sequência &amp; Arquitetura no FigJam ↗
            </a>
          </div>
        </div>

        {/* Part 1: Recruiter Role Lens (Designed in Subframe) */}
        <div className="space-y-8 border-b border-[#4F4539] pb-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs font-medium text-[#EFBE74] uppercase tracking-[0.12em] block">
                Avaliação Rápida para Empresas
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#E2E2E8] tracking-tight">
                Como gero valor no seu time de engenharia
              </h2>
              <p className="text-[15px] text-[#D3C4B4] leading-relaxed">
                Selecione a lente técnica mais próxima da sua necessidade para ver entregas reais,
                domínio de produção e decisões arquiteturais.
              </p>
            </div>

            <a
              href={PROFILE.figjamArchitecture}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start lg:self-auto px-4 py-2.5 rounded-[4px] bg-[#282A2E] border border-[#4F4539] hover:border-[#EFBE74] text-[#E2E2E8] hover:text-[#EFBE74] font-mono text-xs uppercase tracking-wider transition-colors duration-150 shrink-0"
            >
              <Layers className="w-3.5 h-3.5 text-[#EFBE74]" />
              Diagrama de Arquitetura (FigJam)
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Interactive Role Lens Selector Tabs */}
          <div
            role="tablist"
            aria-label="Lentes técnicas por perfil de atuação"
            className="flex flex-wrap items-center gap-3"
          >
            {ROLE_LENSES.map((lens) => {
              const active = lens.id === activeLens.id
              return (
                <button
                  key={lens.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveLensId(lens.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-[4px] font-mono text-xs uppercase tracking-wider transition-colors duration-150 ${
                    active
                      ? "bg-[#EFBE74] text-[#432C00] font-semibold"
                      : "bg-[#1E2024] text-[#D3C4B4] border border-[#4F4539] hover:border-[#EFBE74] hover:text-[#E2E2E8]"
                  }`}
                >
                  {lens.tabLabel}
                </button>
              )
            })}
          </div>

          {/* Asymmetric 5/7 Role Lens Bento */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <SpotlightCard
              tone="default"
              className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="relative z-20 space-y-4">
                <span className="font-mono text-[11px] font-medium text-[#EFBE74] uppercase tracking-[0.12em] block">
                  {activeLens.eyebrow}
                </span>
                <h3 className="font-display text-2xl font-normal text-[#E2E2E8] leading-snug">
                  {activeLens.headline}
                </h3>
                <p className="text-[15px] text-[#D3C4B4] leading-relaxed">
                  {activeLens.summary}
                </p>
              </div>

              <div className="relative z-20 flex flex-wrap gap-2 pt-5 border-t border-[#4F4539]">
                {activeLens.tags.map((tag) => (
                  <span
                    key={tag.label}
                    className={`px-3 py-1 rounded-[2px] bg-[#0C0E12] border border-[#4F4539] font-mono text-[11px] uppercase tracking-wider ${
                      tag.tone === "brass"
                        ? "text-[#EFBE74]"
                        : tag.tone === "sky"
                          ? "text-[#A6C9FA]"
                          : "text-[#D3C4B4]"
                    }`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            </SpotlightCard>

            <div className="lg:col-span-7 flex flex-col gap-4">
              {activeLens.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="bg-[#0C0E12] border border-[#4F4539] hover:border-[#EFBE74]/70 rounded-[4px] p-5 sm:p-6 space-y-1.5 transition-colors duration-150"
                >
                  <span
                    className={`font-mono text-[11px] uppercase tracking-[0.1em] block ${
                      pillar.eyebrowTone === "brass"
                        ? "text-[#EFBE74]"
                        : pillar.eyebrowTone === "sky"
                          ? "text-[#A6C9FA]"
                          : "text-[#D3C4B4]"
                    }`}
                  >
                    {pillar.eyebrow}
                  </span>
                  <h4 className="text-[15px] font-semibold text-[#E2E2E8] leading-snug">
                    {pillar.title}
                  </h4>
                  <p className="text-sm text-[#D3C4B4] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Part 2: Engineering Case Studies (Problem -> Decision -> Impact) */}
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs font-medium text-[#EFBE74] uppercase tracking-[0.12em] block">
              Decisões de Arquitetura
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#E2E2E8] tracking-tight">
              Como penso problemas reais de engenharia
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {ARCHITECTURE_CASES.map((item) => (
              <SpotlightCard
                key={item.project}
                tone="default"
                className="p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="relative z-20 space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#4F4539] font-mono text-[11px] uppercase tracking-wider">
                    <span className="text-[#EFBE74]">{item.tag}</span>
                    <span className="text-[#9B8F7F]">{item.project}</span>
                  </div>

                  <h3 className="font-display text-xl text-[#E2E2E8] leading-snug">
                    {item.title}
                  </h3>

                  <div className="space-y-3.5 text-sm">
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] text-[#9B8F7F] uppercase tracking-[0.12em] block">
                        Problema
                      </span>
                      <p className="text-[#D3C4B4] leading-relaxed">{item.problem}</p>
                    </div>

                    <div className="space-y-1">
                      <span className="font-mono text-[10px] text-[#EFBE74] uppercase tracking-[0.12em] block">
                        Decisão Arquitetural
                      </span>
                      <p className="text-[#D3C4B4] leading-relaxed">{item.decision}</p>
                    </div>

                    <div className="space-y-1">
                      <span className="font-mono text-[10px] text-[#A6C9FA] uppercase tracking-[0.12em] block">
                        Impacto
                      </span>
                      <p className="text-[#E2E2E8] leading-relaxed">{item.impact}</p>
                    </div>
                  </div>
                </div>

                <div className="relative z-20 pt-4 border-t border-[#4F4539]/70">
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#EFBE74] hover:underline"
                  >
                    Ver código e documentação
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

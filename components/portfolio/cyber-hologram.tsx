"use client"

import { useState, useRef, useEffect } from "react"
import { Terminal, Send, Shield, Server, Cpu } from "lucide-react"

const MatrixRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = canvas.parentElement?.clientWidth || 380
    canvas.height = 170

    const cols = Math.floor(canvas.width / 10)
    const yPos = Array(cols).fill(0)

    const draw = () => {
      ctx.fillStyle = "rgba(9, 9, 11, 0.16)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = "#38bdf8"
      ctx.font = "10px monospace"

      for (let i = 0; i < yPos.length; i++) {
        const text = String.fromCharCode(Math.floor(Math.random() * 93) + 33)
        ctx.fillText(text, i * 10, yPos[i])
        yPos[i] = yPos[i] > 170 && Math.random() > 0.96 ? 0 : yPos[i] + 10
      }
    }

    const interval = setInterval(draw, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[170px] rounded-lg block"
    />
  )
}

export default function CyberHologram() {
  const inputRef = useRef<HTMLInputElement>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const isFirstRender = useRef(true)
  const [terminalInput, setTerminalInput] = useState("")
  const [matrixActive, setMatrixActive] = useState(false)
  const [activeTab, setActiveTab] = useState(0)

  const [cliLines, setCliLines] = useState<string[]>([
    "wallison@zero-trust ~ $ system status",
    "Role: Analista de Sistemas · AI Sec & Cloud IAM",
    "Education: ADS (Graduado) · Pós Eng. de Software",
    "Open Source: 24+ repos · 22 live browser studios",
    "Zero-Trust Core: FortiGate / pfSense / GCP / Azure",
    "Digite 'help', 'projects', 'stack', 'ai' ou 'matrix'.",
  ])

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [cliLines])

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim()
    if (!trimmed) return

    const lower = trimmed.toLowerCase()
    let response: string[] = []

    if (lower === "help") {
      response = [
        "Comandos disponíveis:",
        "  status    - Perfil atual e status Zero-Trust",
        "  projects  - Principais ferramentas open-source",
        "  stack     - Linguagens, Cloud e Infraestrutura",
        "  ai        - Segurança de IA, MCP & Gemini",
        "  matrix    - Ativa chuva de dados Matrix",
        "  clear     - Limpa a saída do terminal",
      ]
    } else if (lower === "status") {
      response = [
        "Wallison Araujo (@WallisonWS)",
        "  Atuação: Analista de Sistemas (Saúde / Medicina Diagnóstica)",
        "  Formação: ADS + Pós-graduação em Engenharia de Software",
        "  Privacidade: Local-First · Zero Telemetry · LGPD",
      ]
    } else if (lower === "projects") {
      response = [
        "Destaques Open-Source (24+ projetos):",
        "  [1] headroom-shield     -> -60–95% tokens LLM + OWASP + MCP",
        "  [2] cloud-iam-zero-trust -> GCP/Azure/AWS + KQL/YARA-L",
        "  [3] aegis-llm-guard     -> OWASP LLM Firewall + PII Vault",
        "  [4] sre-osv-sentinel    -> Google SRE SLO + OSV.dev API",
      ]
    } else if (lower === "stack") {
      response = [
        "Stack Unificada:",
        "  Dev: Python · TypeScript · Go · Next.js · SQL · Three.js",
        "  Cloud: GCP · Microsoft Azure · Docker · Kubernetes · Terraform",
        "  Infra: FortiGate · pfSense · Aruba · UniFi · XCP-ng · Linux",
      ]
    } else if (lower === "ai") {
      response = [
        "AI Security & Google AI Studio:",
        "  Assistente integrado via Next.js /api/chat + @google/genai",
        "  Defesas: Prompt Injection, MCP Rug-Pull, RAG Unicode, SAST",
      ]
    } else if (lower === "matrix") {
      setMatrixActive(true)
      response = ["Protocolo Matrix ativado por 6 segundos..."]
      setTimeout(() => setMatrixActive(false), 6000)
    } else if (lower === "clear") {
      setCliLines([])
      return
    } else {
      response = [`Comando não reconhecido: ${trimmed} (digite 'help')`]
    }

    setCliLines((prev) => [...prev, `wallison@zero-trust ~ $ ${trimmed}`, ...response])
  }

  return (
    <div className="p-3 sm:p-4 space-y-3">
      {/* Telemetry mini cards */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => executeCommand("status")}
          className="rounded-xl bg-white/[0.03] hover:bg-sky-500/10 border border-white/[0.08] p-2.5 text-left transition-colors"
        >
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-sky-400">
            <Shield className="w-3 h-3" />
            ZERO-TRUST
          </div>
          <div className="text-xs font-semibold text-white mt-1">Ativo</div>
        </button>

        <button
          type="button"
          onClick={() => executeCommand("projects")}
          className="rounded-xl bg-white/[0.03] hover:bg-indigo-500/10 border border-white/[0.08] p-2.5 text-left transition-colors"
        >
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-indigo-400">
            <Server className="w-3 h-3" />
            APPS LIVE
          </div>
          <div className="text-xs font-semibold text-white mt-1">22 Studios</div>
        </button>

        <button
          type="button"
          onClick={() => executeCommand("ai")}
          className="rounded-xl bg-white/[0.03] hover:bg-emerald-500/10 border border-white/[0.08] p-2.5 text-left transition-colors"
        >
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
            <Cpu className="w-3 h-3" />
            IA ENGINE
          </div>
          <div className="text-xs font-semibold text-white mt-1">Gemini Ready</div>
        </button>
      </div>

      {/* Console Box */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="rounded-xl bg-[#07080d] border border-white/10 overflow-hidden cursor-text"
      >
        <div className="flex items-center justify-between px-3 py-2 border-b border-white/[0.08] bg-zinc-900/70">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-sky-400" />
            <span className="text-[11px] font-mono text-zinc-300">
              zero-trust-console.sh
            </span>
          </div>
          <div className="flex gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500/75" />
            <span className="w-2 h-2 rounded-full bg-amber-400/75" />
            <span className="w-2 h-2 rounded-full bg-emerald-400/75" />
          </div>
        </div>

        <div className="h-[190px] overflow-y-auto p-3 font-mono text-[11px] leading-relaxed space-y-1">
          {matrixActive ? (
            <MatrixRain />
          ) : (
            <>
              {cliLines.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.startsWith("wallison@")
                      ? "text-sky-400"
                      : "text-zinc-300"
                  }
                >
                  {line}
                </div>
              ))}
              <div ref={endRef} />
            </>
          )}
        </div>

        <div className="flex items-center gap-2 px-3 py-2 border-t border-white/[0.08] bg-zinc-950">
          <span className="text-[11px] font-mono text-sky-400">$</span>
          <input
            ref={inputRef}
            type="text"
            value={terminalInput}
            onChange={(e) => setTerminalInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                executeCommand(terminalInput)
                setTerminalInput("")
              }
            }}
            placeholder="digite help, projects, stack, ai, matrix..."
            className="flex-1 bg-transparent text-xs font-mono text-white placeholder:text-zinc-600 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => {
              executeCommand(terminalInput)
              setTerminalInput("")
            }}
            className="p-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 transition-colors"
            aria-label="Executar comando"
          >
            <Send className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Quick command buttons */}
      <div className="flex flex-wrap gap-1.5 justify-center">
        {[
          { label: "Status", cmd: "status" },
          { label: "Projetos", cmd: "projects" },
          { label: "Stack", cmd: "stack" },
          { label: "AI & Gemini", cmd: "ai" },
          { label: "Matrix", cmd: "matrix" },
        ].map((tab, idx) => (
          <button
            key={tab.cmd}
            type="button"
            onClick={() => {
              setActiveTab(idx)
              executeCommand(tab.cmd)
            }}
            className={`px-3 py-1 rounded-full text-[11px] font-mono transition-all ${
              activeTab === idx
                ? "bg-sky-500/20 text-sky-300 border border-sky-400/40"
                : "bg-white/[0.03] text-zinc-400 hover:text-white border border-white/[0.07]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  )
}

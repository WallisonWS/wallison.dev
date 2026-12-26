"use client"

import { useState, useRef, useEffect } from "react"
import { Terminal, Send } from "lucide-react"

const MatrixRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = canvas.parentElement?.clientWidth || 380
    canvas.height = 175

    const cols = Math.floor(canvas.width / 10)
    const yPos = Array(cols).fill(0)

    const draw = () => {
      ctx.fillStyle = "rgba(12, 14, 18, 0.18)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = "#EFBE74"
      ctx.font = "10px monospace"

      for (let i = 0; i < yPos.length; i++) {
        const text = String.fromCharCode(Math.floor(Math.random() * 93) + 33)
        ctx.fillText(text, i * 10, yPos[i])
        yPos[i] = yPos[i] > 175 && Math.random() > 0.96 ? 0 : yPos[i] + 10
      }
    }

    const interval = setInterval(draw, 50)
    return () => clearInterval(interval)
  }, [])

  return <canvas ref={canvasRef} className="w-full h-[175px] block" />
}

export default function CyberHologram() {
  const inputRef = useRef<HTMLInputElement>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const isFirstRender = useRef(true)
  const [terminalInput, setTerminalInput] = useState("")
  const [matrixActive, setMatrixActive] = useState(false)

  const [cliLines, setCliLines] = useState<string[]>([
    "$ wallison-cli --profile --production",
    "> Cargo: Analista de Sistemas · Medicina Diagnóstica (BR)",
    "> Infra: FortiGate · pfSense · Aruba · AD · XCP-ng · Linux",
    "> Engenharia: Python · TypeScript · Go · GCP · Azure · OWASP LLM",
    "> Foco: Sistemas críticos, LGPD e arquitetura local-first",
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
        "Comandos: status | projects | stack | ai | matrix | clear",
      ]
    } else if (lower === "status") {
      response = [
        "> Wallison Pereira (@WallisonWS)",
        "> Analista de Sistemas · Medicina Diagnóstica · Brasil",
        "> Formação: ADS (Graduado) + Pós Eng. de Software",
      ]
    } else if (lower === "projects") {
      response = [
        "> [1] headroom-shield     (-60–95% tokens + OWASP + MCP)",
        "> [2] cloud-iam-zero-trust (GCP/Azure/AWS + KQL/YARA-L)",
        "> [3] aegis-llm-guard     (OWASP LLM Firewall + PII Vault)",
        "> [4] sre-osv-sentinel    (Google SRE SLO + OSV.dev API)",
      ]
    } else if (lower === "stack") {
      response = [
        "> Dev: Python · TypeScript · Go · Next.js · SQL · Three.js",
        "> Cloud: GCP · Microsoft Azure · Docker · K8s · Terraform",
        "> Infra: FortiGate · pfSense · Aruba · UniFi · XCP-ng · Linux",
      ]
    } else if (lower === "ai") {
      response = [
        "> Assistente integrado via /api/chat (@google/genai / Gemini)",
        "> Defesas: Prompt Injection, MCP Rug-Pull, RAG Unicode, SAST",
      ]
    } else if (lower === "matrix") {
      setMatrixActive(true)
      response = ["> Protocolo Matrix ativado por 6s..."]
      setTimeout(() => setMatrixActive(false), 6000)
    } else if (lower === "clear") {
      setCliLines([])
      return
    } else {
      response = [`> Comando não reconhecido: ${trimmed} (digite 'help')`]
    }

    setCliLines((prev) => [...prev, `$ ${trimmed}`, ...response])
  }

  return (
    <div className="p-2 space-y-3">
      <div
        onClick={() => inputRef.current?.focus()}
        className="rounded-[2px] bg-[#0C0E12] border border-[#4F4539] overflow-hidden cursor-text"
      >
        <div className="flex items-center justify-between px-3 py-2 border-b border-[#4F4539] bg-[#1A1C20]">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-[#EFBE74]" />
            <span className="text-[11px] font-mono text-[#D3C4B4]">
              wallison-cli.sh
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#EFBE74]">LOCAL / ZERO-TRUST</span>
        </div>

        <div className="h-[235px] overflow-y-auto p-3.5 font-mono text-xs leading-relaxed space-y-1.5">
          {matrixActive ? (
            <MatrixRain />
          ) : (
            <>
              {cliLines.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.startsWith("$")
                      ? "text-[#EFBE74]"
                      : line.includes("Headroom") || line.includes("Assistente")
                        ? "text-[#A6C9FA]"
                        : "text-[#E2E2E8]"
                  }
                >
                  {line}
                </div>
              ))}
              <div ref={endRef} />
            </>
          )}
        </div>

        <div className="flex items-center gap-2 px-3 py-2 border-t border-[#4F4539] bg-[#1A1C20]">
          <span className="text-xs font-mono text-[#EFBE74]">$</span>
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
            className="flex-1 bg-transparent text-xs font-mono text-[#E2E2E8] placeholder:text-[#9B8F7F] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => {
              executeCommand(terminalInput)
              setTerminalInput("")
            }}
            className="p-1.5 rounded-[2px] bg-[#EFBE74] hover:bg-[#C89B54] text-[#432C00] transition-colors"
            aria-label="Executar comando"
          >
            <Send className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {["status", "projects", "stack", "ai", "matrix"].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="px-2.5 py-1 rounded-[2px] bg-[#1E2024] border border-[#4F4539] hover:border-[#EFBE74] text-[11px] font-mono text-[#D3C4B4] hover:text-[#EFBE74] transition-colors"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  )
}

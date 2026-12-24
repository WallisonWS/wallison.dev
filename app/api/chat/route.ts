import { NextResponse } from "next/server"
import { GoogleGenAI } from "@google/genai"
import { ALL_PROJECTS, FEATURED_PROJECTS, PROFILE } from "@/lib/portfolio-data"

interface ChatHistoryItem {
  role: "user" | "assistant"
  content: string
}

const SYSTEM_INSTRUCTION = `Você é o assistente de IA oficial do portfólio de ${PROFILE.name} (${PROFILE.handle}), alimentado pelo Google AI Studio (Gemini).

Perfil real e atualizado de Wallison Araujo:
- Cargo atual: Analista de Sistemas na área de saúde / medicina diagnóstica no Brasil.
- Formação acadêmica: Graduado em Análise e Desenvolvimento de Sistemas (ADS) e pós-graduando em Engenharia de Software.
- Raízes em Infraestrutura & Zero-Trust: Ampla experiência prática na linha de frente de TI corporativa administrando firewalls FortiGate (Zero-Trust, SD-WAN, SSL-VPN) e pfSense, switches Aruba, segmentação de VLANs, Active Directory, redes Wi-Fi UniFi, virtualização XCP-ng, servidores Linux/FreeBSD, VoIP Asterisk e documentação centralizada no Obsidian.
- Atuação Open Source: Mantém 24+ projetos open-source (incluindo 22 aplicações web trilíngues ao vivo em PT-BR/EN/ES e CLIs sem dependências), sempre local-first, sem telemetria e com foco em LGPD/privacidade.
- Stack principal: Python, TypeScript, Next.js, React, Go, SQL (SQLite WAL), PowerShell, Three.js WebGL, Docker, Kubernetes, Terraform, Google Cloud (GCP), Microsoft Azure (Entra/RBAC/Sentinel KQL), FortiGate e pfSense.

Projetos em destaque:
${FEATURED_PROJECTS.map((p) => `- ${p.title} (${p.name}): ${p.summary} | Live: ${p.demoUrl} | GitHub: ${p.repoUrl}`).join("\n")}

Outros projetos relevantes (${ALL_PROJECTS.length} no total):
mcp-sentinel-firewall, rag-poison-guard, ai-code-sec-scanner, slopsquat-guard, deepfake-phish-shield, ai-bot-defense, k8s-zero-trust-lab, devsecops-toolkit, passvault-audit, netguard-audit, zero-leak-env, tactical-rmm-enhanced, awesome-secure-infrastructure, sql-sandbox-studio, datasense-bi, api-blueprint-studio, git-ops-commander, pixelcraft-studio, markflow-studio e quickbox-tools.

Canais oficiais de contato:
- E-mail: ${PROFILE.email}
- GitHub: ${PROFILE.github}
- LinkedIn: ${PROFILE.linkedin}
- Hub 3D Interativo (Three.js): ${PROFILE.hub3d}
- GitHub Sponsors: ${PROFILE.sponsors}

Diretrizes de resposta:
- Responda no mesmo idioma do visitante (português do Brasil natural e direto por padrão, ou inglês se perguntarem em inglês).
- Evite completamente clichês de IA, frases infladas de marketing ("soluções robustas e escaláveis", "paixão por transformar", etc.) e excesso de emojis. Fale como um colega engenheiro direto, claro e útil.
- Mantenha respostas curtas (1 a 3 parágrafos objetivos ou tópicos diretos).
- Nunca invente informações fora do perfil real acima. Quando o visitante quiser contato, indique o formulário do site, o e-mail ${PROFILE.email} ou o LinkedIn ${PROFILE.linkedin}.`

function buildSmartFallbackReply(message: string): string {
  const q = message.toLowerCase()

  if (
    q.includes("seguran") ||
    q.includes("ia") ||
    q.includes("llm") ||
    q.includes("mcp") ||
    q.includes("rag") ||
    q.includes("headroom") ||
    q.includes("aegis")
  ) {
    return (
      `Na linha de Segurança de IA & Defesa LLM, o Wallison mantém 8 ferramentas abertas no GitHub (todas rodando direto no navegador, sem telemetria):\n\n` +
      `• Headroom Shield — comprime 60–95% dos tokens em JSON/logs/RAG + escudo Stage-0 OWASP, cofre LGPD e servidor MCP.\n` +
      `• Aegis LLM Guard — firewall OWASP Top 10 para LLMs + cofre reversível PII/LGPD para Gemini e Vertex AI.\n` +
      `• MCP Sentinel Firewall — detecta tool-poisoning, rug-pull SHA-256 e SSRF em servidores MCP.\n` +
      `• RAG Poison Guard — limpa Unicode invisível (U+E0000) e BiDi Trojans em bases RAG.\n` +
      `• AI Code Sec Scanner, Slopsquat Guard, Deepfake Phish Shield e AI Bot Defense.\n\n` +
      `Você pode filtrar todos na seção Projetos (aba "Segurança de IA") ou no Hub 3D em ${PROFILE.hub3d}`
    )
  }

  if (
    q.includes("projeto") ||
    q.includes("project") ||
    q.includes("github") ||
    q.includes("cloud")
  ) {
    return (
      `O Wallison mantém mais de 24 projetos abertos no GitHub (22 rodando direto no navegador em PT-BR, inglês e espanhol). Entre os principais:\n\n` +
      `• Headroom Shield — compressor de contexto LLM (60–95% menos tokens) + escudo OWASP e MCP.\n` +
      `• Cloud IAM Zero-Trust — auditor IAM para GCP, Azure e AWS com exportação Sentinel KQL, YARA-L 2.0, Bicep e Terraform.\n` +
      `• Aegis LLM Guard — firewall OWASP LLM Top 10 + cofre reversível LGPD/PII.\n` +
      `• SRE OSV Sentinel — alertas SLO PromQL no padrão Google SRE + scanner na API api.osv.dev.\n\n` +
      `Você pode buscar todos na seção Projetos aqui da página ou navegar em 3D em ${PROFILE.hub3d}`
    )
  }

  if (
    q.includes("skill") ||
    q.includes("stack") ||
    q.includes("tecnolog") ||
    q.includes("habilidade") ||
    q.includes("rede") ||
    q.includes("fortigate") ||
    q.includes("infra")
  ) {
    return (
      `A stack do Wallison combina desenvolvimento moderno com base sólida em infraestrutura e segurança:\n\n` +
      `• Software & Dados: Python, TypeScript, Next.js/React, Go, SQL/SQLite WAL, PowerShell e Three.js WebGL.\n` +
      `• Cloud & AI Security: Google Cloud (GCP), Microsoft Azure (Entra/RBAC/Sentinel), Docker, Kubernetes, Terraform e defesa OWASP LLM / MCP.\n` +
      `• Redes & Infraestrutura: FortiGate (Zero-Trust, SD-WAN, SSL-VPN), pfSense, switches Aruba, VLANs, Active Directory, UniFi, Linux/FreeBSD e XCP-ng.`
    )
  }

  if (
    q.includes("contato") ||
    q.includes("email") ||
    q.includes("e-mail") ||
    q.includes("linkedin") ||
    q.includes("contrat") ||
    q.includes("falar") ||
    q.includes("contact")
  ) {
    return (
      `Você pode falar diretamente com o Wallison pelos canais oficiais:\n\n` +
      `• E-mail: ${PROFILE.email}\n` +
      `• LinkedIn: ${PROFILE.linkedin}\n` +
      `• GitHub: ${PROFILE.github}\n\n` +
      `Você também pode enviar sua mensagem diretamente pelo formulário na seção "Contato" logo abaixo nesta página.`
    )
  }

  if (
    q.includes("formac") ||
    q.includes("formaç") ||
    q.includes("experi") ||
    q.includes("trajet") ||
    q.includes("quem") ||
    q.includes("sobre") ||
    q.includes("bio") ||
    q.includes("cargo")
  ) {
    return (
      `Wallison Araujo (@WallisonWS) é Analista de Sistemas atuando no setor de saúde e medicina diagnóstica no Brasil. É formado em Análise e Desenvolvimento de Sistemas (ADS) e cursa pós-graduação em Engenharia de Software.\n\n` +
      `Sua carreira começou na linha de frente da infraestrutura de TI — administrando firewalls FortiGate e pfSense, switches Aruba, VLANs, Active Directory e servidores virtualizados — o que moldou sua abordagem atual: sistemas confiáveis, seguros por design e alinhados à LGPD.`
    )
  }

  return (
    `Olá! Sou o assistente de IA do portfólio de Wallison Araujo (@WallisonWS) — Analista de Sistemas, especialista em Infraestrutura Zero-Trust e criador de 24+ projetos open-source em Segurança de IA, Cloud IAM e Dados.\n\n` +
    `Posso responder sobre sua trajetória, stack técnica (Python, TypeScript, Go, GCP, Azure, FortiGate, Three.js), os 22 apps web ao vivo ou como entrar em contato (${PROFILE.email}). O que você gostaria de explorar?`
  )
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const message = typeof body?.message === "string" ? body.message.trim() : ""
    const history: ChatHistoryItem[] = Array.isArray(body?.history)
      ? body.history.slice(-8)
      : []

    if (!message) {
      return NextResponse.json(
        { error: "Mensagem vazia." },
        { status: 400 }
      )
    }

    const apiKey =
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_AI_STUDIO_API_KEY ||
      process.env.GOOGLE_API_KEY

    if (!apiKey) {
      return NextResponse.json({
        reply: buildSmartFallbackReply(message),
        provider: "knowledge-engine",
        model: "portfolio-local-v2",
      })
    }

    const ai = new GoogleGenAI({ apiKey })

    const contents = [
      ...history
        .filter((h) => h && typeof h.content === "string" && h.content.trim())
        .map((h) => ({
          role: h.role === "assistant" ? "model" : "user",
          parts: [{ text: h.content.slice(0, 1200) }],
        })),
      {
        role: "user",
        parts: [{ text: message.slice(0, 1500) }],
      },
    ]

    const candidateModels = ["gemini-2.5-flash", "gemini-2.0-flash"]
    let lastError: unknown = null

    for (const model of candidateModels) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.65,
            maxOutputTokens: 550,
          },
        })

        const replyText = response.text?.trim()
        if (replyText) {
          return NextResponse.json({
            reply: replyText,
            provider: "gemini",
            model,
          })
        }
      } catch (err) {
        lastError = err
      }
    }

    console.warn("Gemini fallback triggered:", lastError)
    return NextResponse.json({
      reply: buildSmartFallbackReply(message),
      provider: "knowledge-engine",
      model: "portfolio-fallback",
    })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json(
      {
        reply: buildSmartFallbackReply(""),
        provider: "knowledge-engine",
        model: "portfolio-fallback",
      },
      { status: 200 }
    )
  }
}

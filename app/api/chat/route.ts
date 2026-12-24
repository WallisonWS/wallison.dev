import { NextResponse } from "next/server"
import { GoogleGenAI } from "@google/genai"
import { FEATURED_PROJECTS, PROFILE } from "@/lib/portfolio-data"

interface ChatHistoryItem {
  role: "user" | "assistant"
  content: string
}

const SYSTEM_INSTRUCTION = `Você é o assistente de IA oficial do portfólio de ${PROFILE.name} (${PROFILE.handle}), alimentado pelo Google AI Studio (Gemini).

Perfil real e atualizado de Wallison Araujo:
- Cargo atual: Analista de Sistemas na área de saúde / medicina diagnóstica no Brasil.
- Formação acadêmica: Graduado em Análise e Desenvolvimento de Sistemas (ADS) e pós-graduando em Engenharia de Software.
- Raízes em Infraestrutura & Zero-Trust: Ampla experiência prática na linha de frente de TI corporativa administrando firewalls FortiGate (Zero-Trust, SD-WAN, SSL-VPN) e pfSense, switches Aruba, segmentação de VLANs, Active Directory, redes Wi-Fi UniFi, virtualização XCP-ng, servidores Linux/FreeBSD, VoIP Asterisk e documentação centralizada no Obsidian.
- Atuação Open Source: Desenvolve ferramentas abertas de engenharia (segurança de IA, auditoria IAM multi-cloud, SRE, redes e análise local de dados), sempre local-first, auditáveis, sem telemetria e aderentes à LGPD.
- Stack principal: Python, TypeScript, Next.js, React, Go, SQL (SQLite WAL), PowerShell, Three.js WebGL, Docker, Kubernetes, Terraform, Google Cloud (GCP), Microsoft Azure (Entra/RBAC/Sentinel KQL), FortiGate e pfSense.

Projetos em destaque:
${FEATURED_PROJECTS.map((p) => `- ${p.title} (${p.name}): ${p.summary} | Live: ${p.demoUrl} | GitHub: ${p.repoUrl}`).join("\n")}

Outros projetos no diretório técnico:
mcp-sentinel-firewall, rag-poison-guard, ai-code-sec-scanner, slopsquat-guard, deepfake-phish-shield, ai-bot-defense, k8s-zero-trust-lab, devsecops-toolkit, passvault-audit, netguard-audit, zero-leak-env, tactical-rmm-enhanced, awesome-secure-infrastructure, sql-sandbox-studio, datasense-bi, api-blueprint-studio, git-ops-commander, pixelcraft-studio, markflow-studio e quickbox-tools.

Canais oficiais de contato:
- E-mail: ${PROFILE.email}
- GitHub: ${PROFILE.github}
- LinkedIn: ${PROFILE.linkedin}
- Hub 3D Interativo (Three.js): ${PROFILE.hub3d}
- GitHub Sponsors: ${PROFILE.sponsors}

Diretrizes de resposta:
- Responda no mesmo idioma do visitante (português do Brasil natural e direto por padrão, ou inglês se perguntarem em inglês).
- Evite completamente clichês de IA, frases infladas de marketing ("soluções robustas e escaláveis", "paixão por transformar", etc.) e contagens genéricas de quantidade de repositórios ou aplicativos. Destaque impacto prático, visão ponta a ponta (Infraestrutura → Segurança → Software), vivência em ambientes críticos de saúde/LGPD e arquiteturas reais.
- Fale como um colega engenheiro direto, claro e objetivo, ideal para recrutadores e lideranças técnicas (1 a 3 parágrafos objetivos ou tópicos diretos).
- Nunca invente informações fora do perfil real acima. Quando o visitante quiser contato, indique o formulário do site, o e-mail ${PROFILE.email} ou o LinkedIn ${PROFILE.linkedin}.`

function buildSmartFallbackReply(message: string): string {
  const q = message.toLowerCase()

  if (
    q.includes("diferencial") ||
    q.includes("contrat") ||
    q.includes("empresa") ||
    q.includes("vaga") ||
    q.includes("recrut")
  ) {
    return (
      `O principal diferencial do Wallison para times de tecnologia é a visão ponta a ponta entre infraestrutura crítica, segurança e software:\n\n` +
      `• Produção crítica e LGPD: atua como Analista de Sistemas em medicina diagnóstica, onde estabilidade, integridade de dados SQL e privacidade são exigências diárias.\n` +
      `• Base real de redes e servidores: vivência prática com FortiGate, pfSense, switches Aruba, VLANs, Active Directory, XCP-ng e Linux.\n` +
      `• Engenharia moderna: aplica Python, TypeScript, Go, GCP, Azure e defesas OWASP LLM para resolver problemas reais de cloud, SRE e segurança de IA.\n\n` +
      `Para conversar sobre oportunidades: ${PROFILE.email} ou ${PROFILE.linkedin}`
    )
  }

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
      `Na linha de Segurança de IA e Cloud, o Wallison desenvolve ferramentas abertas voltadas a riscos reais de produção (todas auditáveis e local-first):\n\n` +
      `• Headroom Shield — comprime 60–95% dos tokens em JSON/logs/RAG + escudo Stage-0 OWASP, cofre LGPD e servidor MCP.\n` +
      `• Cloud IAM Zero-Trust — auditor IAM para GCP, Azure e AWS com exportação Sentinel KQL, YARA-L 2.0, Bicep e Terraform.\n` +
      `• Aegis LLM Guard — firewall OWASP Top 10 para LLMs + cofre reversível PII/LGPD para Gemini e Vertex AI.\n` +
      `• MCP Sentinel Firewall, RAG Poison Guard, AI Code Sec Scanner, Slopsquat Guard e AI Bot Defense.\n\n` +
      `Você pode explorar cada arquitetura na seção Projetos ou no Hub 3D em ${PROFILE.hub3d}`
    )
  }

  if (
    q.includes("projeto") ||
    q.includes("project") ||
    q.includes("github") ||
    q.includes("cloud")
  ) {
    return (
      `O portfólio técnico do Wallison reúne projetos open-source voltados a Segurança de IA, Cloud IAM, SRE, redes e análise local de dados. Entre os destaques:\n\n` +
      `• Headroom Shield — compressor de contexto LLM (60–95% menos tokens) + escudo OWASP e MCP.\n` +
      `• Cloud IAM Zero-Trust — auditor IAM para GCP, Azure e AWS com exportação Sentinel KQL, YARA-L 2.0, Bicep e Terraform.\n` +
      `• Aegis LLM Guard — firewall OWASP LLM Top 10 + cofre reversível LGPD/PII.\n` +
      `• SRE OSV Sentinel — alertas SLO PromQL no padrão Google SRE + scanner na API api.osv.dev.\n\n` +
      `Você pode filtrar por domínio no Diretório Técnico desta página ou navegar em 3D em ${PROFILE.hub3d}`
    )
  }

  if (
    q.includes("skill") ||
    q.includes("stack") ||
    q.includes("tecnolog") ||
    q.includes("habilidade") ||
    q.includes("rede") ||
    q.includes("fortigate") ||
    q.includes("infra") ||
    q.includes("sistemas")
  ) {
    return (
      `A atuação do Wallison conecta infraestrutura corporativa com engenharia de software e cloud:\n\n` +
      `• Sistemas & Software: Analista de Sistemas em medicina diagnóstica, Python, TypeScript, Next.js/React, Go, SQL/SQLite WAL, PowerShell e Three.js.\n` +
      `• Cloud & Segurança de IA: Google Cloud (GCP), Microsoft Azure (Entra/RBAC/Sentinel), Docker, Kubernetes, Terraform e defesa OWASP LLM / MCP.\n` +
      `• Redes & Infraestrutura: FortiGate (Zero-Trust, SD-WAN, SSL-VPN), pfSense, switches Aruba, VLANs, Active Directory, UniFi, Linux/FreeBSD e XCP-ng.`
    )
  }

  if (
    q.includes("contato") ||
    q.includes("email") ||
    q.includes("e-mail") ||
    q.includes("linkedin") ||
    q.includes("falar") ||
    q.includes("contact")
  ) {
    return (
      `Você pode falar diretamente com o Wallison pelos canais oficiais:\n\n` +
      `• LinkedIn: ${PROFILE.linkedin}\n` +
      `• E-mail: ${PROFILE.email}\n` +
      `• GitHub: ${PROFILE.github}\n\n` +
      `Também é possível enviar uma mensagem pelo formulário na seção "Contato" logo abaixo nesta página.`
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
      `Sua trajetória começou na linha de frente da infraestrutura de TI — administrando firewalls FortiGate e pfSense, switches Aruba, VLANs, Active Directory e servidores virtualizados — o que traz visão completa de disponibilidade, segurança por padrão e conformidade com a LGPD.`
    )
  }

  return (
    `Olá! Sou o assistente do portfólio de Wallison Araujo (@WallisonWS) — Analista de Sistemas em medicina diagnóstica, com base prática em Infraestrutura Zero-Trust, Cloud (GCP/Azure) e Segurança de IA.\n\n` +
    `Posso detalhar o diferencial técnico dele, experiência em produção, stack (Python, TypeScript, Go, FortiGate, GCP, Azure) ou canais de contato (${PROFILE.email}). O que você gostaria de consultar?`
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

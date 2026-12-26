export type ProjectCategory = "ai-security" | "cloud-infra" | "data-dev"

export interface PortfolioProject {
  id: string
  name: string
  title: string
  category: ProjectCategory
  summary: string
  tags: string[]
  demoUrl?: string
  repoUrl: string
  featured?: boolean
  version?: string
  accent?: string
}

export const PROFILE = {
  name: "Wallison Pereira",
  handle: "@WallisonWS",
  role: "Analista de Sistemas | Governança de TI | Banco de Dados e SQL",
  shortBio:
    "Trabalho como analista de sistemas em medicina diagnóstica, em Goiânia. Sou formado em ADS e estou cursando Engenharia de Software. No dia a dia, organizo processos, cuido de integrações e banco de dados e ajudo a manter a operação segura e rastreável.",
  location: "Brasil",
  email: "wallisonoficial85@gmail.com",
  github: "https://github.com/WallisonWS",
  linkedin: "https://www.linkedin.com/in/wallisonws/",
  hub3d: "https://wallisonws.github.io/WallisonWS/?lang=pt",
  sponsors: "https://github.com/sponsors/WallisonWS",
  portfolioUrl: "https://wallison-dev.vercel.app/",
  figjamArchitecture: "https://www.figma.com/board/NlL5sUniM8l7uDnPzbaCsk",
  figmaDesignSystem: "https://www.figma.com/design/fK7Olb36TC007IOENNnyn7",
  cvPdfUrl: "/Wallison-Araujo-CV.pdf",
} as const

export const IMPACT_PILLARS = [
  {
    eyebrow: "Operação Crítica",
    title: "Medicina Diagnóstica",
    detail: "Sistemas clínicos, SQL e integridade LGPD",
    accent: "brass",
  },
  {
    eyebrow: "Infraestrutura & Redes",
    title: "Redes & Zero-Trust",
    detail: "FortiGate, pfSense, Aruba, AD e Linux",
    accent: "light",
  },
  {
    eyebrow: "Cloud & IA Aplicada",
    title: "GCP, Azure & LLM Sec",
    detail: "IAM multi-cloud, OWASP LLM e SRE",
    accent: "light",
  },
  {
    eyebrow: "Visão Ponta a Ponta",
    title: "Infra → Software",
    detail: "Da rede corporativa ao código em produção",
    accent: "sky",
  },
] as const

export const FEATURED_PROJECTS: PortfolioProject[] = [
  {
    id: "headroom-shield",
    name: "headroom-shield",
    title: "Headroom Shield",
    category: "ai-security",
    version: "v1.1.0",
    accent: "#38bdf8",
    featured: true,
    summary:
      "Problema: prompt grande custa caro e pode vazar dado pessoal. Solução: compressor de contexto LLM sem dependências que reduz 60–95% dos tokens em JSON, logs e RAG, integrando escudo Stage-0 OWASP contra Prompt Injection, cofre reversível LGPD/PII, CCR em SQLite WAL e servidor MCP standalone.",
    tags: ["60–95% Menos Tokens", "SQLite WAL CCR", "MCP Server", "Gemini & Azure AI"],
    demoUrl: "https://wallisonws.github.io/headroom-shield/",
    repoUrl: "https://github.com/WallisonWS/headroom-shield",
  },
  {
    id: "cloud-iam-zero-trust",
    name: "cloud-iam-zero-trust",
    title: "Cloud IAM Zero-Trust",
    category: "cloud-infra",
    version: "v1.0.0",
    accent: "#60a5fa",
    featured: true,
    summary:
      "Problema: permissão demais em cloud vira risco. Solução: auditor IAM multi-cloud para Google Cloud (GCP), Microsoft Azure (Entra/RBAC) e AWS que identifica escalação de privilégios e exporta detecções prontas em Microsoft Sentinel KQL, Google SecOps YARA-L 2.0, Azure Bicep e Terraform.",
    tags: ["GCP IAM", "Microsoft Azure", "Sentinel KQL & YARA-L", "Bicep & Terraform"],
    demoUrl: "https://wallisonws.github.io/cloud-iam-zero-trust/",
    repoUrl: "https://github.com/WallisonWS/cloud-iam-zero-trust",
  },
  {
    id: "aegis-llm-guard",
    name: "aegis-llm-guard",
    title: "Aegis LLM Guard",
    category: "ai-security",
    version: "v2.0.0",
    accent: "#c084fc",
    featured: true,
    summary:
      "Problema: prompt pode injetar instrução e expor dado pessoal. Solução: firewall OWASP Top 10 para LLMs integrado a um cofre reversível local para mascaramento de dados pessoais (LGPD/PII) antes de enviar prompts ao Google Gemini, Vertex AI e fluxos de agentes autônomos.",
    tags: ["OWASP LLM Top 10", "Cofre LGPD/PII", "Python & JS SDK", "Zero Upload"],
    demoUrl: "https://wallisonws.github.io/aegis-llm-guard/",
    repoUrl: "https://github.com/WallisonWS/aegis-llm-guard",
  },
  {
    id: "sre-osv-sentinel",
    name: "sre-osv-sentinel",
    title: "SRE OSV Sentinel",
    category: "cloud-infra",
    version: "v1.0.0",
    accent: "#34d399",
    featured: true,
    summary:
      "Problema: alerta demais esconde o incidente real. Solução: calculadora de alertas SLO multi-window / multi-burn-rate no padrão Google SRE (PromQL) combinada a um scanner em tempo real de vulnerabilidades supply-chain na API oficial Google OSV.dev para npm, PyPI, Go e Flutter.",
    tags: ["Google SRE SLO", "PromQL", "OSV.dev API", "Supply-Chain Sec"],
    demoUrl: "https://wallisonws.github.io/sre-osv-sentinel/",
    repoUrl: "https://github.com/WallisonWS/sre-osv-sentinel",
  },
]

export const ALL_PROJECTS: PortfolioProject[] = [
  // AI Security & LLM Defense (8)
  ...FEATURED_PROJECTS.filter((p) => p.category === "ai-security"),
  {
    id: "mcp-sentinel-firewall",
    name: "mcp-sentinel-firewall",
    title: "MCP Sentinel Firewall",
    category: "ai-security",
    summary:
      "Auditor Zero-Trust para servidores MCP e agentes de código: detecta Tool-Poisoning, previne Rug-Pull via pinning SHA-256 e bloqueia SSRF e exfiltração de segredos.",
    tags: ["MCP Security", "SHA-256 Pinning", "Zero-Trust"],
    demoUrl: "https://wallisonws.github.io/mcp-sentinel-firewall/",
    repoUrl: "https://github.com/WallisonWS/mcp-sentinel-firewall",
  },
  {
    id: "rag-poison-guard",
    name: "rag-poison-guard",
    title: "RAG Poison Guard",
    category: "ai-security",
    summary:
      "Firewall de ingestão para Vector DBs e documentos RAG contra Prompt Injection indireto, tags Unicode invisíveis (U+E0000), BiDi Trojans e exfiltração por Markdown.",
    tags: ["RAG Defense", "Unicode U+E0000", "Vector DB"],
    demoUrl: "https://wallisonws.github.io/rag-poison-guard/",
    repoUrl: "https://github.com/WallisonWS/rag-poison-guard",
  },
  {
    id: "ai-code-sec-scanner",
    name: "ai-code-sec-scanner",
    title: "AI Code Sec Scanner",
    category: "ai-security",
    summary:
      "Scanner SAST multi-arquivo sem dependências baseado em regras CWE para Python, JS/TS e Go, com exportação em PR Markdown e SARIF v2.1.0.",
    tags: ["SAST", "Regras CWE", "SARIF v2.1.0"],
    demoUrl: "https://wallisonws.github.io/ai-code-sec-scanner/",
    repoUrl: "https://github.com/WallisonWS/ai-code-sec-scanner",
  },
  {
    id: "slopsquat-guard",
    name: "slopsquat-guard",
    title: "Slopsquat Guard",
    category: "ai-security",
    summary:
      "Defesa contra alucinação de pacotes por IA (Slopsquatting), typosquatting em npm/PyPI e scripts postinstall maliciosos com auditoria ao vivo.",
    tags: ["Supply Chain", "npm & PyPI", "CLI + Web"],
    demoUrl: "https://wallisonws.github.io/slopsquat-guard/",
    repoUrl: "https://github.com/WallisonWS/slopsquat-guard",
  },
  {
    id: "deepfake-phish-shield",
    name: "deepfake-phish-shield",
    title: "Deepfake Phish Shield",
    category: "ai-security",
    summary:
      "Detector de domínios homograph/Punycode, typosquatting de marcas e auditor completo de SPF/DKIM/DMARC com gerador estrito p=reject.",
    tags: ["Anti-Phishing", "Punycode", "SPF/DKIM/DMARC"],
    demoUrl: "https://wallisonws.github.io/deepfake-phish-shield/",
    repoUrl: "https://github.com/WallisonWS/deepfake-phish-shield",
  },
  {
    id: "ai-bot-defense",
    name: "ai-bot-defense",
    title: "AI Bot Defense",
    category: "ai-security",
    summary:
      "Defesa Blue-Team contra bots autônomos de IA, fuzzers e scrapers com honeypots, tarpit rate limiters e regras instantâneas para Nginx, Cloudflare WAF, Fail2Ban e FastAPI.",
    tags: ["Blue Team", "WAF / Nginx", "Honeypots"],
    demoUrl: "https://wallisonws.github.io/ai-bot-defense/",
    repoUrl: "https://github.com/WallisonWS/ai-bot-defense",
  },

  // Cloud, SRE & Zero-Trust Infrastructure (9)
  ...FEATURED_PROJECTS.filter((p) => p.category === "cloud-infra"),
  {
    id: "k8s-zero-trust-lab",
    name: "k8s-zero-trust-lab",
    title: "K8s Zero-Trust Lab",
    category: "cloud-infra",
    summary:
      "Gerador visual de Kubernetes NetworkPolicy e auditor YAML de CIS Pod Security Standards para clusters GKE, EKS e AKS.",
    tags: ["Kubernetes", "NetworkPolicy", "CIS Benchmark"],
    demoUrl: "https://wallisonws.github.io/k8s-zero-trust-lab/",
    repoUrl: "https://github.com/WallisonWS/k8s-zero-trust-lab",
  },
  {
    id: "devsecops-toolkit",
    name: "devsecops-toolkit",
    title: "DevSecOps Toolkit",
    category: "cloud-infra",
    summary:
      "Suíte DevSecOps local-first: Firewall Transpiler (FortiGate/pfSense/MikroTik/Aruba/AWS), CIDR/VLSM, CVSS 3.1, SOC Log Scanner, JWT, Docker Hardening e Kit Brasil PIX.",
    tags: ["FortiGate / pfSense", "CIDR / VLSM", "DevSecOps"],
    demoUrl: "https://wallisonws.github.io/devsecops-toolkit/",
    repoUrl: "https://github.com/WallisonWS/devsecops-toolkit",
  },
  {
    id: "passvault-audit",
    name: "passvault-audit",
    title: "PassVault Audit",
    category: "cloud-infra",
    summary:
      "Laboratório 100% offline de autenticação e criptografia: debugger RFC 6238 TOTP 2FA ao vivo, estimador de quebra em GPU H100 e gerador Diceware CSPRNG.",
    tags: ["RFC 6238 TOTP", "Crypto Lab", "Offline"],
    demoUrl: "https://wallisonws.github.io/passvault-audit/",
    repoUrl: "https://github.com/WallisonWS/passvault-audit",
  },
  {
    id: "netguard-audit",
    name: "netguard-audit",
    title: "NetGuard Audit",
    category: "cloud-infra",
    summary:
      "Auditor de segurança em Python + PowerShell: nota A+ a F para TLS e HTTP Security Headers, varredura de segredos Git e relatórios HTML executivos.",
    tags: ["TLS & Headers", "Python + PS", "Sec Audit"],
    demoUrl: "https://wallisonws.github.io/netguard-audit/",
    repoUrl: "https://github.com/WallisonWS/netguard-audit",
  },
  {
    id: "zero-leak-env",
    name: "zero-leak-env",
    title: "Zero-Leak .env",
    category: "cloud-infra",
    summary:
      "Auditor de segredos e entropia de Shannon para arquivos .env com conversão segura para .env.example, Kubernetes Secret YAML e comandos gh secret.",
    tags: ["Shannon Entropy", "K8s Secrets", "DevSecOps"],
    demoUrl: "https://wallisonws.github.io/zero-leak-env/",
    repoUrl: "https://github.com/WallisonWS/zero-leak-env",
  },
  {
    id: "tactical-rmm-enhanced",
    name: "tactical-rmm-enhanced",
    title: "Tactical RMM Enhanced",
    category: "cloud-infra",
    summary:
      "Monorepo RMM Full-Stack (Django API + Vue 3 Dashboard + Go Agent) aprimorado com segurança EDR, telemetria em tempo real, automação Winget e diagnósticos de rede.",
    tags: ["Django", "Vue 3", "Go Agent", "EDR & RMM"],
    repoUrl: "https://github.com/WallisonWS/tactical-rmm-enhanced",
  },
  {
    id: "awesome-secure-infrastructure",
    name: "awesome-secure-infrastructure",
    title: "Awesome Secure Infrastructure",
    category: "cloud-infra",
    summary:
      "Guia prático de arquitetura Zero-Trust, cheat sheets CLI (FortiGate, Aruba, pfSense, Active Directory), automação de backups e blocklists de Threat Intelligence.",
    tags: ["Zero-Trust", "FortiGate & Aruba", "Threat Intel"],
    repoUrl: "https://github.com/WallisonWS/awesome-secure-infrastructure",
  },

  // Data, Systems & Developer Utilities (7)
  {
    id: "sql-sandbox-studio",
    name: "sql-sandbox-studio",
    title: "SQL Sandbox Studio",
    category: "data-dev",
    summary:
      "Motor SQL nativo no navegador sem backend: arraste qualquer CSV ou JSON e execute SELECT, WHERE, GROUP BY, SUM/AVG/COUNT e ORDER BY em milissegundos.",
    tags: ["Browser SQL", "CSV & JSON", "Zero Upload"],
    demoUrl: "https://wallisonws.github.io/sql-sandbox-studio/",
    repoUrl: "https://github.com/WallisonWS/sql-sandbox-studio",
  },
  {
    id: "datasense-bi",
    name: "datasense-bi",
    title: "DataSense BI",
    category: "data-dev",
    summary:
      "Dashboard BI instantâneo no navegador sem envio de arquivos: KPIs automáticos, tabelas dinâmicas (Pivot), gráficos interativos e relatórios executivos em Markdown.",
    tags: ["BI Local", "Pivot Tables", "KPIs & Charts"],
    demoUrl: "https://wallisonws.github.io/datasense-bi/",
    repoUrl: "https://github.com/WallisonWS/datasense-bi",
  },
  {
    id: "api-blueprint-studio",
    name: "api-blueprint-studio",
    title: "API Blueprint Studio",
    category: "data-dev",
    summary:
      "Workbench de APIs client-side: gere OpenAPI 3.1 YAML, TypeScript Zod, Python Pydantic v2, Go Structs e assinaturas WebCrypto HMAC-SHA256 direto no navegador.",
    tags: ["OpenAPI 3.1", "Zod / Pydantic / Go", "WebCrypto"],
    demoUrl: "https://wallisonws.github.io/api-blueprint-studio/",
    repoUrl: "https://github.com/WallisonWS/api-blueprint-studio",
  },
  {
    id: "git-ops-commander",
    name: "git-ops-commander",
    title: "GitOps Commander",
    category: "data-dev",
    summary:
      "Assistente interativo de resgate Git: limpeza de segredos vazados, desfazer commit na main, detached HEAD, recuperação via reflog e gerador .gitignore multi-stack.",
    tags: ["Git Recovery", "Reflog Rescue", "Conventional Commits"],
    demoUrl: "https://wallisonws.github.io/git-ops-commander/",
    repoUrl: "https://github.com/WallisonWS/git-ops-commander",
  },
  {
    id: "pixelcraft-studio",
    name: "pixelcraft-studio",
    title: "PixelCraft Studio",
    category: "data-dev",
    summary:
      "Estúdio criativo 100% client-side para devs: screenshots HD de código, compressor WebP/PNG local, laboratório CSS Glassmorphism/Tailwind e verificador WCAG 2.1.",
    tags: ["WebP Optimizer", "WCAG 2.1", "Tailwind Lab"],
    demoUrl: "https://wallisonws.github.io/pixelcraft-studio/",
    repoUrl: "https://github.com/WallisonWS/pixelcraft-studio",
  },
  {
    id: "markflow-studio",
    name: "markflow-studio",
    title: "MarkFlow Studio",
    category: "data-dev",
    summary:
      "Editor Markdown split-view com templates em 1 clique para Currículo Tech ATS, README GitHub e RFC de Arquitetura + exportação limpa em PDF e HTML.",
    tags: ["Markdown", "ATS Resume", "Architecture RFC"],
    demoUrl: "https://wallisonws.github.io/markflow-studio/",
    repoUrl: "https://github.com/WallisonWS/markflow-studio",
  },
  {
    id: "quickbox-tools",
    name: "quickbox-tools",
    title: "QuickBox Tools",
    category: "data-dev",
    summary:
      "Suíte utilitária gratuita sem anúncios: QR Code PIX EMV (CRC16 Banco Central), QR Wi-Fi/WhatsApp, gerador de orçamento em PDF, simulador USD-BRL PJ e Pomodoro.",
    tags: ["PIX CRC16", "PDF Builder", "Zero Ads"],
    demoUrl: "https://wallisonws.github.io/quickbox-tools/",
    repoUrl: "https://github.com/WallisonWS/quickbox-tools",
  },
]

export const EDUCATION = [
  {
    period: "Em andamento",
    status: "Cursando",
    title: "Engenharia de Software",
    institution: "Em andamento",
    description:
      "Estudos em arquitetura de software, qualidade e sistemas distribuídos, aplicados ao trabalho com sistemas e processos.",
  },
  {
    period: "Concluído",
    status: "Graduado",
    title: "Tecnologia em Análise e Desenvolvimento de Sistemas (ADS)",
    institution: "Ensino Superior de Tecnologia",
    description:
      "Base sólida em engenharia de sistemas, bancos de dados SQL, estruturas de dados, redes e desenvolvimento web/mobile.",
  },
  {
    period: "Formação Contínua",
    status: "Especializações",
    title: "Segurança de Redes, Cloud & Arquitetura Zero-Trust",
    institution: "Fortinet Training · pfSense · Cisco CCNA · GCP & Azure",
    description:
      "Aprofundamento prático em firewalls de próxima geração, segmentação VLAN, IAM multi-cloud, Kubernetes e OWASP LLM Top 10.",
  },
] as const

export const EXPERIENCE = [
  {
    period: "Atual",
    role: "Analista de Sistemas",
    sector: "Medicina Diagnóstica · Produção Crítica",
    description:
      "Análise, sustentação e integração de sistemas clínicos em operação crítica. Atuação focada em estabilidade do ambiente, consistência de dados SQL, continuidade de negócio e conformidade rigorosa com a LGPD.",
    highlights: ["Sistemas Clínicos", "SQL & Dados", "LGPD", "Integrações"],
  },
  {
    period: "Base Operacional",
    role: "Infraestrutura, Redes & Segurança",
    sector: "Operação Corporativa & Zero-Trust",
    description:
      "Trabalhei com redes e servidores corporativos: firewalls FortiGate e pfSense, switches Aruba, segmentação em VLANs, Active Directory, Wi-Fi UniFi, virtualização XCP-ng, Linux/FreeBSD, VoIP Asterisk e automação em Python e PowerShell.",
    highlights: ["FortiGate & pfSense", "Aruba & VLANs", "Active Directory", "XCP-ng & Linux"],
  },
  {
    period: "Pesquisa & Open Source",
    role: "Arquitetura & Ferramentas de Segurança",
    sector: "@WallisonWS · Engenharia Aplicada",
    description:
      "Criação contínua de ferramentas auditáveis para problemas reais de segurança de IA (OWASP LLM e MCP), auditoria IAM multi-cloud, SRE e análise local de dados — projetadas para rodar sem envio de dados a terceiros.",
    highlights: ["Segurança de IA", "GCP & Azure IAM", "Python / TS / Go", "Three.js"],
  },
] as const

export const SKILL_CATEGORIES = [
  {
    id: "ai-cloud",
    title: "Segurança de IA, Cloud & SRE",
    accent: "cyan",
    items: [
      {
        name: "OWASP LLM & AI Sec",
        level: "Foco atual",
        detail: "Defesa contra Prompt Injection, MCP Tool-Poisoning, RAG sanitization e cofres reversíveis LGPD/PII.",
      },
      {
        name: "Google Cloud & Gemini",
        level: "Experiência prática",
        detail: "GCP IAM Zero-Trust, SecOps YARA-L 2.0, Google AI Studio / Gemini API e padrões Google SRE SLO.",
      },
      {
        name: "Microsoft Azure & Entra",
        level: "Experiência prática",
        detail: "Auditoria Azure RBAC/Entra ID, detecções Microsoft Sentinel KQL, Bicep e identidade corporativa.",
      },
      {
        name: "Docker, K8s & Terraform",
        level: "Experiência prática",
        detail: "Hardening CIS de containers, Kubernetes NetworkPolicy, Pod Security Standards e Infraestrutura como Código.",
      },
    ],
  },
  {
    id: "infra-net",
    title: "Infraestrutura, Redes & Zero-Trust",
    accent: "indigo",
    items: [
      {
        name: "FortiGate & pfSense",
        level: "Experiência prática",
        detail: "Políticas Zero-Trust, SD-WAN, SSL-VPN/IPsec, Web Filter, pfBlockerNG, sniffer e diagnóstico CLI.",
      },
      {
        name: "Switches Aruba & UniFi",
        level: "Experiência prática",
        detail: "Segmentação VLAN, LACP, Spanning-Tree, Wi-Fi corporativo isolado e mapeamento seguro de SSIDs.",
      },
      {
        name: "Linux, FreeBSD & XCP-ng",
        level: "Experiência prática",
        detail: "Administração de servidores Debian/Ubuntu/FreeBSD, hipervisores XCP-ng, snapshots e alta disponibilidade.",
      },
      {
        name: "Active Directory & VoIP",
        level: "Experiência prática",
        detail: "Domain Controllers, GPOs, auditoria AD via PowerShell, Asterisk SIP e documentação viva no Obsidian.",
      },
    ],
  },
  {
    id: "dev-data",
    title: "Engenharia de Software & Dados",
    accent: "emerald",
    items: [
      {
        name: "Python & Go",
        level: "Experiência prática",
        detail: "CLIs zero-dependency, automação NetDevOps (SSH/APIs), servidores MCP, scanners SAST e agentes RMM.",
      },
      {
        name: "TypeScript, React & Next.js",
        level: "Experiência prática",
        detail: "Aplicações web modernas, WebCrypto, WebGL/Three.js interativo e estúdios browser-native local-first.",
      },
      {
        name: "SQL, SQLite WAL & BI",
        level: "Experiência prática",
        detail: "Modelagem relacional, consultas analíticas, SQLite WAL CCR, engines SQL client-side e dashboards KPI/Pivot.",
      },
      {
        name: "PowerShell, Git & Flutter",
        level: "Uso no trabalho",
        detail: "Automação Windows/AD, workflows CI/CD GitHub Actions, recuperação Git e apps multiplataforma em Flutter.",
      },
    ],
  },
] as const

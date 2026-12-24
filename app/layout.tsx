import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google"
import { MainLayout } from "@/components/layout/main-layout"
import type { Metadata } from "next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700", "800"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://wallison-dev.vercel.app"),
  title: "Wallison Araujo (@WallisonWS) | Análise de Sistemas, Segurança de IA & Infra Zero-Trust",
  description:
    "Portfólio interativo em Three.js e Google AI Studio (Gemini) de Wallison Araujo: Analista de Sistemas, especialista em Infraestrutura Zero-Trust e criador de 24+ projetos open-source em Segurança de IA, Multi-Cloud IAM, SRE e Dados.",
  keywords: [
    "Wallison Araujo",
    "WallisonWS",
    "Analista de Sistemas",
    "Segurança de IA",
    "OWASP LLM",
    "Cloud IAM Zero-Trust",
    "GCP",
    "Microsoft Azure",
    "FortiGate",
    "pfSense",
    "NetDevOps",
    "Three.js",
    "Google AI Studio",
    "Gemini",
    "Open Source",
  ],
  authors: [{ name: "Wallison Araujo", url: "https://github.com/WallisonWS" }],
  creator: "Wallison Araujo",
  openGraph: {
    title: "Wallison Araujo (@WallisonWS) | Sistemas, Segurança de IA & Infra Zero-Trust",
    description:
      "Portfólio interativo 3D com 24+ ferramentas open-source local-first para segurança de LLMs, Cloud IAM (GCP/Azure/AWS), SRE e dados.",
    url: "https://wallison-dev.vercel.app/",
    siteName: "Wallison.dev",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/headroom-shield.jpg",
        width: 1280,
        height: 720,
        alt: "Wallison Araujo — Portfólio 3D Interativo",
      },
    ],
  },
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`dark ${inter.variable} ${jetbrainsMono.variable} ${plusJakartaSans.variable}`}
    >
      <body className="bg-[#06070b] text-zinc-100 antialiased">
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  )
}

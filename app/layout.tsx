import { Alata, Instrument_Sans, Source_Code_Pro } from "next/font/google"
import { MainLayout } from "@/components/layout/main-layout"
import type { Metadata } from "next"
import "./globals.css"

const alata = Alata({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400"],
})

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
})

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://wallison-dev.vercel.app"),
  title: "Wallison Pereira (@WallisonWS) | Analista de Sistemas | Governança de TI",
  description:
    "Wallison Pereira (@WallisonWS): Analista de sistemas em medicina diagnóstica. Governança de TI, processos, banco de dados/SQL, segurança da informação e integrações.",
  keywords: [
    "Wallison Pereira",
    "WallisonWS",
    "Analista de Sistemas",
    "Segurança de IA",
    "OWASP LLM",
    "Cloud IAM Zero-Trust",
    "GCP",
    "Microsoft Azure",
    "FortiGate",
    "pfSense",
    "Three.js",
    "Google AI Studio",
    "Gemini",
    "Open Source",
  ],
  authors: [{ name: "Wallison Pereira", url: "https://github.com/WallisonWS" }],
  creator: "Wallison Pereira",
  openGraph: {
    title: "Wallison Pereira (@WallisonWS) | Analista de Sistemas | Governança de TI",
    description:
      "Governança de TI, processos, banco de dados/SQL e segurança da informação. Experiência, projetos e contato.",
    url: "https://wallison-dev.vercel.app/",
    siteName: "Wallison.dev",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/og-wallison-dev.png",
        width: 1920,
        height: 1080,
        alt: "Wallison Pereira — Analista de Sistemas, Governança de TI e Banco de Dados",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wallison Pereira (@WallisonWS) | Analista de Sistemas | Governança de TI",
    description:
      "Governança de TI, processos, banco de dados/SQL e segurança da informação. Experiência, projetos e contato.",
    images: ["/images/og-wallison-dev.png"],
  },
}

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Wallison Pereira",
    alternateName: "@WallisonWS",
    jobTitle: "Analista de Sistemas | Governança de TI | Banco de Dados e SQL",
    url: "https://wallison-dev.vercel.app/",
    email: "mailto:wallisonoficial85@gmail.com",
    sameAs: [
      "https://github.com/WallisonWS",
      "https://www.linkedin.com/in/wallisonws/",
      "https://wallisonws.github.io/WallisonWS/",
    ],
    knowsAbout: [
      "Análise de Sistemas",
      "Medicina Diagnóstica",
      "LGPD",
      "Zero-Trust Architecture",
      "FortiGate",
      "pfSense",
      "Google Cloud IAM",
      "Microsoft Azure",
      "OWASP LLM Security",
      "Python",
      "TypeScript",
      "Go",
      "Three.js WebGL",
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
      className={`dark ${alata.variable} ${instrumentSans.variable} ${sourceCodePro.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-cinema-backdrop-mobile.webp"
          type="image/webp"
          media="(max-width: 768px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/hero-cinema-backdrop.webp"
          type="image/webp"
          media="(min-width: 769px)"
          fetchPriority="high"
        />
      </head>
      <body className="bg-[#111317] text-[#E2E2E8] font-sans antialiased selection:bg-[#EFBE74] selection:text-[#432C00]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  )
}

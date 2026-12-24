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
  title: "Wallison Araujo (@WallisonWS) | Sistemas, Infraestrutura & Segurança",
  description:
    "Wallison Araujo (@WallisonWS): Analista de Sistemas em medicina diagnóstica com base prática em infraestrutura Zero-Trust, Cloud (GCP/Azure), Segurança de IA e engenharia de software.",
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
    "Three.js",
    "Google AI Studio",
    "Gemini",
    "Open Source",
  ],
  authors: [{ name: "Wallison Araujo", url: "https://github.com/WallisonWS" }],
  creator: "Wallison Araujo",
  openGraph: {
    title: "Wallison Araujo (@WallisonWS) | Sistemas, Infraestrutura & Segurança",
    description:
      "Analista de Sistemas, Infraestrutura Zero-Trust, Cloud e Segurança de IA. Arquiteturas em produção, stack técnica e Hub 3D em Three.js.",
    url: "https://wallison-dev.vercel.app/",
    siteName: "Wallison.dev",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/og-wallison-dev.png",
        width: 1920,
        height: 1080,
        alt: "Wallison Araujo — Analista de Sistemas, Infraestrutura Zero-Trust & Segurança de IA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wallison Araujo (@WallisonWS) | Sistemas, Infraestrutura & Segurança",
    description:
      "Analista de Sistemas, Infraestrutura Zero-Trust, Cloud e Segurança de IA. Arquiteturas em produção, stack técnica e Hub 3D em Three.js.",
    images: ["/images/og-wallison-dev.png"],
  },
}

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Wallison Araujo",
    alternateName: "@WallisonWS",
    jobTitle: "Analista de Sistemas · Infraestrutura Zero-Trust & Segurança de IA",
    url: "https://wallison-dev.vercel.app/",
    email: "mailto:wallisonoficial85@gmail.com",
    sameAs: [
      "https://github.com/WallisonWS",
      "https://www.linkedin.com/in/osintpaw/",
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

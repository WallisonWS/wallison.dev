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
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  )
}

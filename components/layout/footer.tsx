"use client"

import Link from "next/link"
import { PROFILE } from "@/lib/portfolio-data"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { name: "Início", href: "#home" },
    { name: "Sobre", href: "#about" },
    { name: "Arquitetura", href: "#architecture" },
    { name: "Projetos", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contato", href: "#contact" },
  ]

  return (
    <footer className="relative z-10 border-t border-[#4F4539] bg-[#0C0E12]">
      <div className="max-w-[1344px] mx-auto px-4 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center gap-3">
              <Link href="/" className="font-display text-xl text-[#E2E2E8] tracking-tight">
                Wallison.dev
              </Link>
              <span className="font-mono text-[11px] text-[#EFBE74] bg-[#282A2E] px-2 py-0.5 rounded-[2px] border border-[#4F4539]">
                {PROFILE.handle}
              </span>
            </div>
            <p className="text-sm text-[#D3C4B4] leading-relaxed max-w-md">
              Analista de Sistemas no Brasil com base sólida em redes corporativas,
              segurança Zero-Trust e desenvolvimento. Engenharia aplicada a ambientes
              críticos, cloud, dados e segurança de IA.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#EFBE74] mb-4">
              Navegação
            </h4>
            <ul className="space-y-2 text-sm">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[#D3C4B4] hover:text-[#EFBE74] transition-colors duration-150"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#EFBE74] mb-4">
              Ecossistema &amp; Contato
            </h4>
            <ul className="space-y-2.5 font-mono text-xs">
              <li>
                <a
                  href={PROFILE.hub3d}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#EFBE74] hover:underline"
                >
                  Hub 3D Interativo (Three.js) ↗
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#EFBE74] hover:underline"
                >
                  Currículo Executivo (PDF) ↗
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.figjamArchitecture}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D3C4B4] hover:text-[#EFBE74] transition-colors"
                >
                  Diagramas Arquitetura &amp; Sequência (FigJam) ↗
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.figmaDesignSystem}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D3C4B4] hover:text-[#EFBE74] transition-colors"
                >
                  Design System &amp; Tokens (Figma) ↗
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-[#E2E2E8] hover:text-[#EFBE74] transition-colors"
                >
                  {PROFILE.email}
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D3C4B4] hover:text-[#EFBE74] transition-colors"
                >
                  linkedin.com/in/wallisonws ↗
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D3C4B4] hover:text-[#EFBE74] transition-colors"
                >
                  github.com/WallisonWS ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#4F4539]/70 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#9B8F7F] font-mono">
          <p>© {currentYear} {PROFILE.name} ({PROFILE.handle}).</p>
          <p>Next.js · Three.js WebGL · Gemini AI</p>
        </div>
      </div>
    </footer>
  )
}

"use client"

import Link from "next/link"
import { Github, Linkedin, Mail, ExternalLink, Heart } from "lucide-react"
import { PROFILE } from "@/lib/portfolio-data"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { name: "Início", href: "#home" },
    { name: "Sobre", href: "#about" },
    { name: "Projetos", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contato", href: "#contact" },
  ]

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-zinc-950/80 backdrop-blur-xl mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              <span className="text-lg font-bold text-white">Wallison.dev</span>
              <span className="text-xs font-mono text-zinc-500">{PROFILE.handle}</span>
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-md">
              Analista de Sistemas no Brasil com base prática em redes e infraestrutura.
              Criando ferramentas open-source gratuitas e sem rastreamento para segurança de IA,
              cloud e dados.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-zinc-300 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-zinc-300 hover:text-sky-300 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="E-mail"
                className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-zinc-300 hover:text-indigo-300 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.sponsors}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Sponsors"
                className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-zinc-300 hover:text-rose-300 transition-colors"
              >
                <Heart className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-4">
              Navegação
            </h4>
            <ul className="space-y-2.5 text-sm">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-zinc-400 hover:text-sky-300 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-4">
              Ecossistema &amp; Contato
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={PROFILE.hub3d}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sky-300 hover:text-sky-200 transition-colors"
                >
                  Hub 3D Interativo (Three.js)
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-zinc-400 hover:text-white transition-colors font-mono text-xs"
                >
                  {PROFILE.email}
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors font-mono text-xs"
                >
                  linkedin.com/in/osintpaw
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.07] mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-zinc-500 font-mono">
          <p>© {currentYear} {PROFILE.name} ({PROFILE.handle}). Todos os direitos reservados.</p>
          <p>Next.js · Three.js WebGL · Google AI Studio (Gemini)</p>
        </div>
      </div>
    </footer>
  )
}

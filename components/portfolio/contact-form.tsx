"use client"

import { useState } from "react"
import { CheckCircle2, Copy, Check, FileText } from "lucide-react"
import { PROFILE } from "@/lib/portfolio-data"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })
  const [status, setStatus] = useState<"idle" | "sent">("idle")
  const [copied, setCopied] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const nextErrors: Record<string, string> = {}
    if (!formData.name.trim()) nextErrors.name = "Informe seu nome"
    if (!formData.email.trim()) {
      nextErrors.email = "Informe seu e-mail"
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = "E-mail inválido"
    }
    if (!formData.message.trim()) nextErrors.message = "Escreva sua mensagem"
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard fallback ignored
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    const subject = encodeURIComponent(
      `[Wallison.dev] Contato de ${formData.name}${formData.company ? ` (${formData.company})` : ""}`
    )
    const body = encodeURIComponent(
      `Nome: ${formData.name}\nE-mail: ${formData.email}\nOrganização: ${formData.company || "Não informada"}\n\nMensagem:\n${formData.message}`
    )

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
    setStatus("sent")
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left 5-Column Direct Contact Channels */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <span className="font-mono text-xs font-medium text-[#EFBE74] uppercase tracking-[0.12em]">
          Oportunidades &amp; Contato
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#E2E2E8] tracking-tight">
          Vamos conversar
        </h2>
        <p className="text-[15px] text-[#D3C4B4] leading-relaxed">
          Disponível para conversas com recrutadores, gerentes de engenharia e lideranças técnicas sobre desafios em Sistemas, Infraestrutura/Cloud, DevSecOps e Segurança de IA.
        </p>
        <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-[2px] bg-[#1A1C20] border border-[#4F4539] font-mono text-[11px] text-[#EFBE74] uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-[#EFBE74]" />
          Aberto a oportunidades e projetos técnicos
        </div>

        <div className="flex flex-col gap-3 pt-3 font-mono text-xs">
          <div className="flex items-center justify-between gap-2 bg-[#1E2024] border border-[#4F4539] rounded-[4px] px-4 py-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-[#E2E2E8] hover:text-[#EFBE74] truncate transition-colors"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copiar e-mail"
              title="Copiar e-mail"
              className="p-1.5 rounded-[2px] bg-[#0C0E12] border border-[#4F4539] text-[#D3C4B4] hover:border-[#EFBE74] hover:text-[#EFBE74] transition-colors shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#EFBE74]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          <a
            href={PROFILE.cvPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between bg-[#1A1C20] border border-[#EFBE74]/70 hover:bg-[#282A2E] rounded-[4px] px-4 py-3 text-[#EFBE74] transition-colors"
          >
            <span className="inline-flex items-center gap-2 font-semibold">
              <FileText className="w-3.5 h-3.5" />
              Baixar Currículo Executivo (PDF)
            </span>
            <span>A4 ↗</span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#1E2024] border border-[#4F4539] hover:border-[#EFBE74] rounded-[4px] px-4 py-3 text-[#D3C4B4] hover:text-[#EFBE74] transition-colors"
          >
            linkedin.com/in/wallisonws ↗
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#1E2024] border border-[#4F4539] hover:border-[#EFBE74] rounded-[4px] px-4 py-3 text-[#D3C4B4] hover:text-[#EFBE74] transition-colors"
          >
            github.com/WallisonWS ↗
          </a>
        </div>
      </div>

      {/* Right 7-Column Architectural Form */}
      <div className="lg:col-span-7 bg-[#1E2024] border border-[#4F4539] rounded-[4px] p-6 sm:p-8">
        {status === "sent" ? (
          <div className="py-10 text-center space-y-4">
            <CheckCircle2 className="w-10 h-10 text-[#EFBE74] mx-auto" />
            <h3 className="font-display text-2xl text-[#E2E2E8]">
              Mensagem pronta no seu cliente de e-mail
            </h3>
            <p className="text-sm text-[#D3C4B4] max-w-md mx-auto">
              Seu cliente de e-mail foi aberto com os dados preenchidos para{" "}
              <span className="font-mono text-[#EFBE74]">{PROFILE.email}</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus("idle")
                setFormData({ name: "", email: "", company: "", message: "" })
              }}
              className="px-5 py-2.5 rounded-[4px] bg-[#282A2E] border border-[#4F4539] hover:border-[#EFBE74] text-[#E2E2E8] font-mono text-xs uppercase"
            >
              Escrever nova mensagem
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] text-[#D3C4B4] uppercase tracking-wider">
                Nome
              </span>
              <input
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Seu nome"
                className="bg-[#0C0E12] border border-[#4F4539] rounded-[4px] px-4 py-2.5 text-sm text-[#E2E2E8] placeholder:text-[#9B8F7F] focus:border-[#EFBE74] focus:outline-none transition-colors"
              />
              {errors.name && (
                <span className="font-mono text-[11px] text-[#FFB4AB]">{errors.name}</span>
              )}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] text-[#D3C4B4] uppercase tracking-wider">
                E-mail
              </span>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="voce@empresa.com"
                className="bg-[#0C0E12] border border-[#4F4539] rounded-[4px] px-4 py-2.5 text-sm text-[#E2E2E8] placeholder:text-[#9B8F7F] focus:border-[#EFBE74] focus:outline-none transition-colors"
              />
              {errors.email && (
                <span className="font-mono text-[11px] text-[#FFB4AB]">{errors.email}</span>
              )}
            </label>

            <label className="sm:col-span-2 flex flex-col gap-1.5">
              <span className="font-mono text-[11px] text-[#D3C4B4] uppercase tracking-wider">
                Empresa / Projeto (opcional)
              </span>
              <input
                name="company"
                type="text"
                value={formData.company}
                onChange={handleChange}
                placeholder="Empresa, equipe ou repositório"
                className="bg-[#0C0E12] border border-[#4F4539] rounded-[4px] px-4 py-2.5 text-sm text-[#E2E2E8] placeholder:text-[#9B8F7F] focus:border-[#EFBE74] focus:outline-none transition-colors"
              />
            </label>

            <label className="sm:col-span-2 flex flex-col gap-1.5">
              <span className="font-mono text-[11px] text-[#D3C4B4] uppercase tracking-wider">
                Mensagem
              </span>
              <textarea
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Assunto, vaga ou feedback sobre algum repositório..."
                className="bg-[#0C0E12] border border-[#4F4539] rounded-[4px] px-4 py-2.5 text-sm text-[#E2E2E8] placeholder:text-[#9B8F7F] focus:border-[#EFBE74] focus:outline-none transition-colors resize-y"
              />
              {errors.message && (
                <span className="font-mono text-[11px] text-[#FFB4AB]">{errors.message}</span>
              )}
            </label>

            <div className="sm:col-span-2 flex justify-end pt-2">
              <button
                type="submit"
                className="bg-[#EFBE74] text-[#432C00] hover:bg-[#C89B54] px-6 py-2.5 rounded-[4px] font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors duration-150"
              >
                Enviar Mensagem
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

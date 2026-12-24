"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Send,
  CheckCircle2,
  AtSign,
  User,
  Briefcase,
  MessageSquare,
  Copy,
  Check,
  Mail,
  Linkedin,
  Github,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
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
      // Fallback ignored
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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6"
    >
      {/* Direct Channels Card */}
      <div className="lg:col-span-5 rounded-2xl bg-zinc-950/75 border border-white/[0.08] backdrop-blur-xl p-6 sm:p-7 flex flex-col justify-between gap-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-sky-400">
            Canais Diretos
          </span>
          <h3 className="text-xl font-semibold text-white mt-2 mb-3">
            Quer trocar uma ideia?
          </h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Se quiser conversar sobre algum projeto open-source, oportunidade em análise de
            sistemas, infraestrutura ou segurança, é só chamar por e-mail, LinkedIn ou pelo formulário ao lado.
          </p>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <Mail className="w-4 h-4 text-sky-400 shrink-0" />
              <span className="text-xs sm:text-sm font-mono text-zinc-200 truncate">
                {PROFILE.email}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-sky-500/20 text-zinc-300 hover:text-sky-300 transition-colors shrink-0"
              title="Copiar e-mail"
              aria-label="Copiar e-mail"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] p-3.5 flex items-center gap-3 text-sm text-zinc-200 transition-colors"
          >
            <Linkedin className="w-4 h-4 text-sky-400 shrink-0" />
            <span className="font-mono text-xs sm:text-sm">linkedin.com/in/osintpaw</span>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] p-3.5 flex items-center gap-3 text-sm text-zinc-200 transition-colors"
          >
            <Github className="w-4 h-4 text-zinc-300 shrink-0" />
            <span className="font-mono text-xs sm:text-sm">github.com/WallisonWS</span>
          </a>
        </div>
      </div>

      {/* Form Card */}
      <div className="lg:col-span-7 rounded-2xl bg-zinc-950/75 border border-white/[0.08] backdrop-blur-xl p-6 sm:p-8 shadow-2xl">
        {status === "sent" ? (
          <div className="py-10 text-center space-y-4">
            <div className="mx-auto w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-semibold text-white">
              Mensagem pronta no seu cliente de e-mail
            </h3>
            <p className="text-sm text-zinc-400 max-w-md mx-auto">
              Seu cliente de e-mail foi aberto com os dados preenchidos para{" "}
              <span className="text-sky-300 font-mono">{PROFILE.email}</span>. Caso não
              tenha aberto automaticamente, copie o endereço ao lado.
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setStatus("idle")
                setFormData({ name: "", email: "", company: "", message: "" })
              }}
              className="border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-white"
            >
              Escrever nova mensagem
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label
                  htmlFor="name"
                  className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5 text-sky-400" />
                  Nome
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Seu nome completo"
                  className="bg-zinc-900/80 border-white/10 text-white placeholder:text-zinc-600 focus:border-sky-400"
                />
                {errors.name && (
                  <p className="text-[11px] font-mono text-rose-400">{errors.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5"
                >
                  <AtSign className="w-3.5 h-3.5 text-indigo-400" />
                  E-mail
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="voce@empresa.com"
                  className="bg-zinc-900/80 border-white/10 text-white placeholder:text-zinc-600 focus:border-sky-400"
                />
                {errors.email && (
                  <p className="text-[11px] font-mono text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="company"
                className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5"
              >
                <Briefcase className="w-3.5 h-3.5 text-violet-400" />
                Empresa / Projeto (opcional)
              </Label>
              <Input
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Nome da empresa, startup ou iniciativa open-source"
                className="bg-zinc-900/80 border-white/10 text-white placeholder:text-zinc-600 focus:border-sky-400"
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="message"
                className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                Mensagem
              </Label>
              <Textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Fale sobre a vaga, projeto ou dúvida que você tem..."
                className="bg-zinc-900/80 border-white/10 text-white placeholder:text-zinc-600 focus:border-sky-400"
              />
              {errors.message && (
                <p className="text-[11px] font-mono text-rose-400">{errors.message}</p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full py-5 rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-600 hover:from-sky-400 hover:to-violet-500 text-white font-semibold text-sm shadow-lg shadow-sky-500/20"
            >
              <Send className="w-4 h-4 mr-2" />
              Enviar Mensagem
            </Button>
          </form>
        )}
      </div>
    </motion.div>
  )
}

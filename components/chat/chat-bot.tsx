"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { SendHorizonal, X, Loader2, Sparkles, User } from "lucide-react"

interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    role: "assistant",
    content:
      "Olá! Sou o assistente do portfólio de Wallison Araujo (@WallisonWS), integrado ao Google AI Studio (Gemini). Posso resumir a experiência dele em Análise de Sistemas, infraestrutura Zero-Trust, Cloud, Segurança de IA e projetos técnicos. O que você gostaria de consultar?",
  },
]

const QUICK_PROMPTS = [
  "Qual o diferencial técnico dele?",
  "Experiência em Infra e Sistemas",
  "Projetos de Segurança de IA e Cloud",
  "Como falar com ele?",
]

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES)
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [providerLabel, setProviderLabel] = useState("GOOGLE AI STUDIO · GEMINI")
  const messagesEndRef = useRef<HTMLDivElement | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [])

  useEffect(() => {
    const onOpenChat = () => setIsOpen(true)
    window.addEventListener("wallison:open-chat", onOpenChat)
    return () => window.removeEventListener("wallison:open-chat", onOpenChat)
  }, [])

  useEffect(() => {
    if (isOpen) {
      if (messages.length > 1) {
        scrollToBottom()
      }
      const timer = setTimeout(() => textareaRef.current?.focus(), 100)
      return () => clearTimeout(timer)
    }
  }, [isOpen, messages, scrollToBottom])

  const sendPrompt = useCallback(
    async (text: string) => {
      const trimmed = text.trim()
      if (!trimmed || isLoading) return

      const userMessage: ChatMessage = { role: "user", content: trimmed }
      setInput("")
      setMessages((prev) => [...prev, userMessage])
      setIsLoading(true)

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: trimmed,
            history: messages.slice(-8),
          }),
        })

        const data = await response.json()
        const reply =
          typeof data?.reply === "string" && data.reply.trim()
            ? data.reply
            : "Não consegui responder agora, mas você pode falar direto em wallisonoficial85@gmail.com."

        if (data?.provider === "gemini") {
          setProviderLabel(`GEMINI · ${String(data.model || "AI STUDIO").toUpperCase()}`)
        } else {
          setProviderLabel("GEMINI READY · BASE LOCAL")
        }

        setMessages((prev) => [...prev, { role: "assistant", content: reply }])
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "Ocorreu uma instabilidade momentânea na conexão. Você pode mandar mensagem direto para wallisonoficial85@gmail.com ou usar o formulário de contato.",
          },
        ])
      } finally {
        setIsLoading(false)
      }
    },
    [isLoading, messages]
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    void sendPrompt(input)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            className="mb-3"
          >
            <div className="w-[340px] sm:w-[390px] bg-[#0C0E12] border border-[#4F4539] rounded-[4px] overflow-hidden flex flex-col">
              {/* Header */}
              <div className="px-4 py-3 bg-[#1E2024] border-b border-[#4F4539] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#EFBE74]" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#E2E2E8] leading-tight">
                      Assistente Gemini
                    </h3>
                    <p className="font-mono text-[10px] text-[#EFBE74] tracking-wider">
                      {providerLabel}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Fechar assistente"
                  className="p-1.5 rounded-[2px] text-[#D3C4B4] hover:text-[#EFBE74] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Messages */}
              <div className="h-80 overflow-y-auto p-4 space-y-3 bg-[#0C0E12]">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[88%] p-3 rounded-[4px] text-xs sm:text-sm leading-relaxed ${
                        message.role === "user"
                          ? "bg-[#EFBE74] text-[#432C00] font-medium"
                          : "bg-[#1E2024] text-[#E2E2E8] border border-[#4F4539]"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1 font-mono text-[10px] uppercase tracking-wider opacity-80">
                        {message.role === "assistant" ? (
                          <Sparkles className="h-3 w-3 text-[#EFBE74]" />
                        ) : (
                          <User className="h-3 w-3" />
                        )}
                        <span>{message.role === "assistant" ? "Gemini" : "Você"}</span>
                      </div>
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    </div>
                  </div>
                ))}

                {messages.length === 1 && !isLoading && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendPrompt(prompt)}
                        className="text-[11px] font-mono text-left px-2.5 py-1.5 rounded-[2px] bg-[#1A1C20] hover:bg-[#282A2E] border border-[#4F4539] hover:border-[#EFBE74] text-[#D3C4B4] hover:text-[#EFBE74] transition-colors"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                )}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="p-3 rounded-[4px] bg-[#1E2024] border border-[#4F4539] flex items-center gap-2 text-xs text-[#D3C4B4] font-mono">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#EFBE74]" />
                      Consultando Gemini...
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <form
                onSubmit={handleSubmit}
                className="p-3 border-t border-[#4F4539] bg-[#1A1C20] flex gap-2 items-end"
              >
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Pergunte sobre projetos, stack ou contato..."
                  rows={1}
                  className="flex-1 resize-none min-h-10 max-h-24 bg-[#0C0E12] border border-[#4F4539] focus:border-[#EFBE74] focus:outline-none text-xs sm:text-sm text-[#E2E2E8] placeholder:text-[#9B8F7F] rounded-[4px] px-3 py-2"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault()
                      if (!isLoading && input.trim()) {
                        void sendPrompt(input)
                      }
                    }
                  }}
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  aria-label="Enviar mensagem"
                  className="h-10 w-10 inline-flex items-center justify-center rounded-[4px] bg-[#EFBE74] hover:bg-[#C89B54] disabled:opacity-50 text-[#432C00] shrink-0 transition-colors"
                >
                  <SendHorizonal className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Option A Understated Pill Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Fechar Assistente Gemini" : "Abrir Assistente Gemini"}
        className="ml-auto inline-flex items-center gap-2 bg-[#282A2E] border border-[#4F4539] hover:border-[#EFBE74] text-[#E2E2E8] px-4 py-2.5 rounded-full transition-colors duration-150"
      >
        {isOpen ? (
          <X className="h-4 w-4 text-[#EFBE74]" />
        ) : (
          <Sparkles className="h-4 w-4 text-[#EFBE74]" />
        )}
        <span className="font-mono text-xs font-medium">
          {isOpen ? "Fechar" : "Assistente Gemini"}
        </span>
      </button>
    </div>
  )
}

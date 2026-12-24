"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { SendHorizonal, X, Loader2, User, Sparkles } from "lucide-react"

interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    role: "assistant",
    content:
      "Olá! Sou o assistente de IA do portfólio de Wallison Araujo (@WallisonWS), integrado ao Google AI Studio (Gemini). Posso responder sobre sua experiência em Análise de Sistemas, Infraestrutura Zero-Trust, Segurança de IA e os 24+ projetos open-source. Como posso ajudar?",
  },
]

const QUICK_PROMPTS = [
  "Qual a trajetória do Wallison?",
  "Quais são os projetos de Segurança de IA?",
  "Qual a stack de Cloud e Redes?",
  "Como entrar em contato?",
]

const messageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

const MinimalistBot = ({
  className = "",
  isActive = false,
  isWaving = false,
  isBlinking = false,
}: {
  className?: string
  isActive?: boolean
  isWaving?: boolean
  isBlinking?: boolean
}) => (
  <motion.div
    className={`relative ${className}`}
    initial={{ scale: 1 }}
    animate={{
      scale: isActive ? [1, 1.04, 1] : 1,
      y: isActive ? [0, -2, 0] : 0,
    }}
    transition={{
      duration: 2.2,
      repeat: isActive ? Number.POSITIVE_INFINITY : 0,
      repeatType: "reverse",
      ease: "easeInOut",
    }}
  >
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="geminiBotGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#818cf8" />
        </linearGradient>
      </defs>

      <rect x="25" y="20" width="50" height="58" rx="24" fill="url(#geminiBotGradient)" />
      <rect x="30" y="30" width="40" height="25" rx="12" fill="#09090b" />

      {/* Explicit initial y1/y2 prevent SVG undefined attribute console errors */}
      <motion.line
        x1="34"
        x2="66"
        y1="34"
        y2="34"
        stroke="#38bdf8"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ y1: 34, y2: 34 }}
        animate={{ y1: [34, 51, 34], y2: [34, 51, 34] }}
        transition={{ duration: 2.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      <motion.g
        initial={{ scaleY: 1 }}
        animate={isBlinking ? { scaleY: [1, 0.15, 1] } : { scaleY: 1 }}
        transition={{ duration: 0.25 }}
        style={{ transformOrigin: "50px 42px" }}
      >
        <circle cx="40" cy="42" r="4.5" fill="#7dd3fc" />
        <circle cx="60" cy="42" r="4.5" fill="#7dd3fc" />
      </motion.g>

      <path
        d={isWaving ? "M40,50 Q50,57 60,50" : "M40,50 Q50,55 60,50"}
        stroke="#34d399"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      <rect x="36" y="13" width="2" height="9" rx="1" fill="#818cf8" />
      <circle cx="37" cy="11" r="3" fill="#38bdf8" />
      <rect x="62" y="13" width="2" height="9" rx="1" fill="#818cf8" />
      <circle cx="63" cy="11" r="3" fill="#38bdf8" />

      <path d="M25,42 L15,47" stroke="#818cf8" strokeWidth="3" strokeLinecap="round" />
      <motion.path
        d="M75,42 L85,34"
        stroke="#38bdf8"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ rotate: 0 }}
        animate={isWaving ? { rotate: [0, -18, 12, -12, 0] } : { rotate: 0 }}
        transition={{ duration: 1.2, repeat: isWaving ? 1 : 0 }}
        style={{ transformOrigin: "75px 42px" }}
      />
    </svg>
  </motion.div>
)

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES)
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isWaving, setIsWaving] = useState(false)
  const [isBlinking, setIsBlinking] = useState(false)
  const [providerLabel, setProviderLabel] = useState("GOOGLE AI STUDIO · GEMINI")
  const messagesEndRef = useRef<HTMLDivElement | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [])

  useEffect(() => {
    if (isOpen) {
      scrollToBottom()
      const timer = setTimeout(() => textareaRef.current?.focus(), 100)
      return () => clearTimeout(timer)
    }
  }, [isOpen, messages, scrollToBottom])

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true)
      setTimeout(() => setIsBlinking(false), 260)
    }, 6000)
    return () => clearInterval(blinkInterval)
  }, [])

  const sendPrompt = useCallback(
    async (text: string) => {
      const trimmed = text.trim()
      if (!trimmed || isLoading) return

      const userMessage: ChatMessage = { role: "user", content: trimmed }
      const nextHistory = [...messages, userMessage]

      setInput("")
      setMessages(nextHistory)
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
            : "Não consegui processar agora, mas você pode falar direto com o Wallison em wallisonoficial85@gmail.com."

        if (data?.provider === "gemini") {
          setProviderLabel(`GEMINI · ${String(data.model || "AI STUDIO").toUpperCase()}`)
        } else {
          setProviderLabel("GEMINI READY · BASE LOCAL")
        }

        setMessages((prev) => [...prev, { role: "assistant", content: reply }])
        setIsWaving(true)
        setTimeout(() => setIsWaving(false), 2000)
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "Ocorreu uma instabilidade momentânea na conexão. Você pode falar diretamente com o Wallison pelo e-mail wallisonoficial85@gmail.com ou pelo formulário de contato na página.",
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
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="mb-3"
          >
            <Card className="w-[340px] sm:w-[390px] shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl bg-zinc-950/95 border border-white/15 overflow-hidden rounded-2xl relative">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400" />

              <CardHeader className="p-4 border-b border-white/[0.08] bg-zinc-900/60">
                <div className="flex justify-between items-center gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/10">
                      <MinimalistBot
                        className="h-8 w-8"
                        isWaving={isWaving}
                        isBlinking={isBlinking}
                        isActive={isLoading}
                      />
                    </div>
                    <div>
                      <CardTitle className="text-sm text-white font-semibold flex items-center gap-1.5">
                        Assistente IA
                        <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                      </CardTitle>
                      <p className="text-[10px] text-sky-300 font-mono tracking-wide">
                        {providerLabel}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(false)}
                    className="text-zinc-400 hover:text-white rounded-lg h-8 w-8"
                    aria-label="Fechar assistente"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="p-0">
                <div className="h-80 overflow-y-auto p-4 space-y-3.5 bg-zinc-950/60">
                  {messages.map((message, index) => (
                    <motion.div
                      key={index}
                      variants={messageVariants}
                      initial="initial"
                      animate="animate"
                      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[88%] p-3 rounded-xl text-xs sm:text-sm leading-relaxed ${
                          message.role === "user"
                            ? "bg-gradient-to-r from-sky-600 to-indigo-600 text-white rounded-tr-none"
                            : "bg-zinc-900/90 text-zinc-200 rounded-tl-none border border-white/[0.08]"
                        }`}
                      >
                        <div className="flex items-center gap-1.5 mb-1">
                          {message.role === "assistant" ? (
                            <Sparkles className="h-3 w-3 text-sky-400" />
                          ) : (
                            <User className="h-3 w-3 text-sky-100" />
                          )}
                          <span className="text-[10px] font-semibold uppercase tracking-wider font-mono opacity-80">
                            {message.role === "assistant" ? "Gemini · Wallison.dev" : "Você"}
                          </span>
                        </div>
                        <p className="whitespace-pre-wrap">{message.content}</p>
                      </div>
                    </motion.div>
                  ))}

                  {/* Quick Prompt Chips on initial state */}
                  {messages.length === 1 && !isLoading && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {QUICK_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => void sendPrompt(prompt)}
                          className="text-[11px] text-left px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-sky-500/15 border border-white/[0.08] hover:border-sky-400/35 text-zinc-300 hover:text-sky-200 transition-colors"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  )}

                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="p-3 rounded-xl bg-zinc-900/90 border border-white/[0.08] flex items-center gap-2 text-xs text-zinc-400 font-mono">
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-400" />
                        Consultando Gemini...
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </CardContent>

              <CardFooter className="p-3 border-t border-white/[0.08] bg-zinc-950">
                <form onSubmit={handleSubmit} className="w-full flex gap-2 items-end">
                  <Textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Pergunte sobre projetos, stack ou contato..."
                    className="resize-none min-h-10 max-h-24 bg-zinc-900 border-white/10 text-white rounded-xl focus:border-sky-400 text-xs sm:text-sm placeholder:text-zinc-500"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        if (!isLoading && input.trim()) {
                          void sendPrompt(input)
                        }
                      }
                    }}
                  />
                  <Button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    size="icon"
                    className="bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white rounded-xl h-10 w-10 shrink-0"
                    aria-label="Enviar mensagem"
                  >
                    <SendHorizonal className="h-4 w-4" />
                  </Button>
                </form>
              </CardFooter>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Orb */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isOpen ? "Fechar assistente de IA" : "Abrir assistente de IA Gemini"}
        className="ml-auto relative group h-14 w-14 flex items-center justify-center rounded-full bg-zinc-950/90 backdrop-blur-xl border border-sky-400/40 shadow-[0_0_28px_rgba(56,189,248,0.28)] hover:border-sky-300 transition-colors"
      >
        {isOpen ? (
          <X className="h-5 w-5 text-white" />
        ) : (
          <MinimalistBot className="h-11 w-11" isWaving={isWaving} isBlinking={isBlinking} isActive />
        )}
      </motion.button>
    </div>
  )
}

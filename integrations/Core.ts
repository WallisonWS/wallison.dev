// Integrações do portfólio Wallison.dev
// O assistente IA agora executa no servidor via /api/chat utilizando @google/genai (Google AI Studio / Gemini).

export async function InvokePortfolioAI(options: {
  message: string
  history?: Array<{ role: "user" | "assistant"; content: string }>
}) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(options),
  })

  if (!response.ok) {
    throw new Error("Falha ao consultar /api/chat")
  }

  return response.json() as Promise<{
    reply: string
    provider: "gemini" | "knowledge-engine"
    model: string
  }>
}

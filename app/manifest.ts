import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Wallison Pereira (@WallisonWS) — Analista de Sistemas | Governança de TI",
    short_name: "Wallison.dev",
    description:
      "Portfólio de Wallison Pereira: Analista de Sistemas em medicina diagnóstica, infraestrutura Zero-Trust, Cloud IAM e Segurança de IA.",
    start_url: "/",
    display: "standalone",
    background_color: "#111317",
    theme_color: "#111317",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  }
}

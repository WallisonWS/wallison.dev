import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    {
      url: "https://wallison-dev.vercel.app/",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://wallison-dev.vercel.app/Wallison-Araujo-CV.pdf",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ]
}

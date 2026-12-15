import type { MetadataRoute } from "next"

const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended"]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, ...AI_BOTS.map((userAgent) => ({ userAgent, allow: "/" }))],
    sitemap: "https://www.alfajor24siete.com.ar/sitemap.xml",
    host: "https://www.alfajor24siete.com.ar",
  }
}

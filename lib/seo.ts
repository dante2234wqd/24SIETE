import type { Metadata } from "next"

export function pageMeta(title: string, description: string, path: string): Metadata {
  const full = `${title} | 24SIETE`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: "24SIETE", locale: "es_AR", type: "website", images: "/opengraph-image.jpg" },
    twitter: { card: "summary_large_image", title: full, description, images: "/twitter-image.jpg" },
  }
}

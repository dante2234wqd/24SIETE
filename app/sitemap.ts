import type { MetadataRoute } from "next"

const SITE_URL = "https://www.alfajor24siete.com.ar"

// Páginas indexables. Sin lastmod (no hay fechas reales de modificación).
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacidad"].map((path) => ({
    url: `${SITE_URL}${path}`,
  }))
}

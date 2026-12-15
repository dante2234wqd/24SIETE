import { trackMetaEvent } from "@/components/MetaPixel"

export function track(name: string, params: Record<string, unknown> = {}) {
  const w = window as Window & { gtag?: (...args: unknown[]) => void }
  w.gtag?.("event", name, params)
}

export function trackLead(form: string, tipo: string | null) {
  track("generate_lead", { form, tipo_comercio: tipo ?? "" })
  trackMetaEvent("Lead", { content_name: form, content_category: tipo ?? "" })
}

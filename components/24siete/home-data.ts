// Datos compartidos por la home desktop (home-desktop.tsx) y mobile (home-mobile.tsx).

import type { FormEvent } from "react"

export const MAIL_INFO = "info@24sietealfajor.com.ar"
export const MAIL_COMERCIAL = "comercial@24sietealfajor.com.ar"

// Preguntas de la home. El diseño solo trae la respuesta de la primera: las que
// no tienen respuesta se muestran cerradas y no se pueden abrir.
export const HOME_FAQS: { question: string; answer?: string }[] = [
  {
    question: "¿QUÉ TRAE EL DISPLAY?",
    answer:
      "12 alfajores de 70 g del sabor que elijas, negro o blanco, más un regalo sorpresa: una decoración 24SIETE para tu árbol de Navidad.",
  },
  { question: "¿CUÁL ES EL REGALO SORPRESA?" },
  { question: "¿CÓMO SON LOS ENVÍOS?" },
  { question: "¿QUÉ MEDIOS DE PAGO ACEPTAN?" },
  { question: "¿VENDEN POR MAYOR?" },
]

// "Quiero distribuir": los campos del diseño (nombre, comercio, localidad,
// WhatsApp) no coinciden con los que pide /api/contacto, así que por ahora el
// envío abre un mail al equipo comercial con los datos cargados.
export function submitDistribuir(e: FormEvent<HTMLFormElement>) {
  e.preventDefault()
  const data = new FormData(e.currentTarget)
  const get = (k: string) => String(data.get(k) ?? "").trim()
  const body = [
    `Nombre y apellido: ${get("nombre")}`,
    `Comercio: ${get("comercio")}`,
    `Localidad: ${get("localidad")}`,
    `WhatsApp: ${get("whatsapp")}`,
  ].join("\n")
  const subject = `Quiero distribuir 24SIETE — ${get("comercio")}`
  window.location.href = `mailto:${MAIL_COMERCIAL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

import { NextResponse } from "next/server"
import { LIMITS, normalizeNombre, normalizeTelefono, TIPOS_COMERCIO } from "@/lib/contact-validation"

// Recibe el formulario "Quiero distribuir" de la home (nombre, comercio,
// localidad y WhatsApp), lo valida y lo reenvía al mismo webhook de n8n que el
// formulario de contacto, con origen "web-home-distribuir" para distinguirlo.
// Los campos van también en el formato de /api/contacto (tipo, zona, mensaje)
// para que el flujo de n8n los pueda leer igual.

const str = (v: unknown) => (typeof v === "string" ? v : "")
const clean = (s: string) => s.replace(/\s+/g, " ").trim()

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    const json = await req.json()
    body = json && typeof json === "object" ? json : {}
  } catch {
    return NextResponse.json({ ok: false, errores: {} }, { status: 400 })
  }

  const nombre = normalizeNombre(str(body.nombre))
  const comercio = clean(str(body.comercio))
  const localidad = clean(str(body.localidad))
  const tipo = str(body.tipo)
  const telefono = normalizeTelefono(str(body.whatsapp))

  const errores: Record<string, string> = {}
  if (nombre.length < LIMITS.nombreMin || nombre.length > LIMITS.nombreMax || !/^\p{L}[\p{L}\p{M}'’ -]*$/u.test(nombre))
    errores.nombre = "Revisá tu nombre y apellido."
  if (comercio.length < 2 || comercio.length > 80) errores.comercio = "Contanos el nombre de tu comercio."
  if (!TIPOS_COMERCIO.includes(tipo)) errores.tipo = "Elegí el tipo de comercio."
  if (localidad.length < 2 || localidad.length > 80) errores.localidad = "Contanos tu localidad."
  if (telefono.length !== LIMITS.telefonoDigits)
    errores.whatsapp = "Revisá el WhatsApp: código de área + número, sin 0 ni 15."
  if (Object.keys(errores).length > 0) return NextResponse.json({ ok: false, errores }, { status: 400 })

  const url = process.env.N8N_WEBHOOK_URL
  const secret = process.env.N8N_WEBHOOK_SECRET
  if (!url || !secret) {
    console.error("Distribuir: faltan N8N_WEBHOOK_URL / N8N_WEBHOOK_SECRET")
    return NextResponse.json({ ok: false }, { status: 500 })
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-webhook-secret": secret },
      body: JSON.stringify({
        nombre,
        email: "",
        telefono: `+54${telefono}`,
        tipo,
        zona: null,
        mensaje: `Quiero distribuir 24SIETE. Comercio: ${comercio}. Localidad: ${localidad}.`,
        comercio,
        localidad,
        aceptaWhatsapp: true,
        origen: "web-home-distribuir",
        enviadoEn: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10000),
    })
    if (!res.ok) throw new Error(`n8n ${res.status}`)
  } catch (err) {
    console.error("Distribuir: error reenviando a n8n:", err)
    return NextResponse.json({ ok: false }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}

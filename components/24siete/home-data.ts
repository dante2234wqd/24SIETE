// Datos compartidos por la home desktop (home-desktop.tsx) y mobile (home-mobile.tsx).

export const MAIL_INFO = "info@24sietealfajor.com.ar"
export const MAIL_COMERCIAL = "comercial@24sietealfajor.com.ar"
export const WHATSAPP_BOT = "5491139391476"
export const CODIGO_TIPO: Record<string, string> = { Kiosco: "#KIOSCO24", Distribuidora: "#DIST24", Mayorista: "#DIST24", Revendedor: "#REV24", Colaborador: "#COLAB24" }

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

// "¿De día o de noche?": texto de cada alfajor según el botón elegido.
// (el del blanco es el del diseño, tal cual)
export const ALFAJOR_TEXT = {
  blanco: "Relleno con súper dulce de leche y baño de respostería blanco. ",
  negro: "Relleno con súper dulce de leche y baño de repostería semiamargo. ",
} as const
export type Alfajor = keyof typeof ALFAJOR_TEXT

// Videos que se reproducen al pasar el cursor por las fotos del lanzamiento.
// Para sumar los que faltan: subir el .mp4 a public/assets/videos y poner la
// ruta en la foto que corresponda.
export const GALLERY_VIDEOS = {
  eventoLanzamiento: "/assets/videos/lanzamiento-1.mp4",
  granDiaMc: "/assets/videos/lanzamiento-2.mp4",
  postales: undefined,
  comunidad: undefined,
  mascota: undefined,
  primerMordisco: undefined,
  prensa: "/assets/videos/prensa-listorti.mp4",
  fabrica: undefined,
} as Record<string, string | undefined>

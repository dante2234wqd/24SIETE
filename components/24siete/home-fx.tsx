"use client"

// Efectos e interacciones de la home nueva (home-desktop.tsx / home-mobile.tsx):
// botones con hover, emojis animados en los títulos, videos en las fotos del
// lanzamiento, la barra del "Recorrido del día" y el formulario de distribuidores.

import Link from "next/link"
import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode, type RefObject } from "react"
import { LottieOverlay } from "./hover-title"
import { MAIL_COMERCIAL } from "./home-data"

const STAR = "/assets/home/assets-estrellas-0-2-1.webp"

// ─── Botón CTA (desktop) ────────────────────────────────────────────────
// Caja blanca con borde negro y sombra verde/negra, texto Cubano y dos
// estrellas. Todo va dentro del mismo link para que se mueva junto: al pasar
// el cursor se levanta (la sombra crece) y las estrellas giran; al hacer
// click se "hunde" sobre la sombra.
export function CtaButton({
  href = "/donde-estamos",
  label,
  left,
  top,
  textWidth,
  starsX,
}: {
  href?: string
  label: string
  left: number
  top: number
  textWidth: number
  /** x de cada estrella, relativa al botón */
  starsX: [number, number]
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="group/cta absolute z-[5] block transition-transform duration-200 ease-out hover:translate-x-[3px] hover:-translate-y-[3px] active:-translate-x-[3px] active:translate-y-[3px]"
      style={{ left, top, width: 414, height: 60 }}
    >
      <span className="absolute inset-0 rounded-[14px] border-3 border-solid border-black bg-white shadow-[-4px_4px_0px_0px_#38c305,-4px_4px_0px_2.5px_#231f20] transition-[box-shadow,background-color] duration-200 group-hover/cta:bg-[#f3ffec] group-hover/cta:shadow-[-8px_8px_0px_0px_#38c305,-8px_8px_0px_2.5px_#231f20] group-active/cta:shadow-[0px_0px_0px_0px_#38c305,0px_0px_0px_2.5px_#231f20]" />
      <span
        className="absolute -translate-x-1/2 -translate-y-1/2 text-center font-[family-name:var(--font-cubano)] text-[28.751px] leading-[40.251px] tracking-[1.4376px] text-black uppercase"
        style={{ left: 204.6, top: 28.4, width: textWidth }}
      >
        {label}
      </span>
      {starsX.map((x, i) => (
        <img
          key={i}
          alt=""
          src={STAR}
          className="pointer-events-none absolute h-[53.68px] w-[47.477px] transition-transform duration-500 ease-out group-hover/cta:rotate-180 group-hover/cta:scale-110"
          style={{ left: x, top: 3 }}
        />
      ))}
    </Link>
  )
}

// ─── Emojis animados al pasar el cursor ─────────────────────────────────
// Los mismos Lottie que usaba la página vieja en sus títulos. Se ubican en %
// sobre el contenedor (que tiene que ser position: relative/absolute).
const EMOJI_SPOTS = [
  { top: "-30%", left: "-6%", k: 1.0, rot: -12 },
  { top: "-36%", left: "40%", k: 0.85, rot: 9 },
  { top: "-14%", left: "92%", k: 1.1, rot: -8 },
  { top: "86%", left: "18%", k: 0.8, rot: 14 },
  { top: "82%", left: "70%", k: 0.95, rot: 6 },
]

export function HoverEmojis({ src, hovered, size }: { src: string; hovered: boolean; size: number }) {
  return (
    <>
      {EMOJI_SPOTS.map((p, i) => (
        <LottieOverlay
          key={i}
          src={src}
          hovered={hovered}
          style={{
            top: p.top,
            left: p.left,
            width: size * p.k,
            height: size * p.k,
            transform: `rotate(${p.rot}deg)`,
            zIndex: 6,
          }}
        />
      ))}
    </>
  )
}

/** div que muestra emojis animados mientras el cursor está encima */
export function EmojiHoverArea({
  className,
  style,
  emoji,
  size,
  children,
}: {
  className?: string
  style?: CSSProperties
  emoji: string
  size: number
  children: ReactNode
}) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className={className}
      style={style}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
      <HoverEmojis src={emoji} hovered={hovered} size={size} />
    </div>
  )
}

// ─── Video al pasar el cursor por una foto ──────────────────────────────
// Se monta dentro de la tarjeta (encima de la foto): escucha el hover del
// elemento padre, reproduce el video (sin sonido) y al salir lo pausa y lo
// vuelve al principio. El archivo recién se descarga en el primer hover.
export function HoverVideo({ src, className = "" }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current
    const host = video?.parentElement
    if (!video || !host) return
    const enter = () => {
      setPlaying(true)
      video.play().catch(() => setPlaying(false))
    }
    const leave = () => {
      setPlaying(false)
      video.pause()
      video.currentTime = 0
    }
    host.addEventListener("mouseenter", enter)
    host.addEventListener("mouseleave", leave)
    return () => {
      host.removeEventListener("mouseenter", enter)
      host.removeEventListener("mouseleave", leave)
    }
  }, [])

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-300 ${playing ? "opacity-100" : "opacity-0"} ${className}`}
    />
  )
}

// ─── Recorrido del día (barra de abajo, desktop) ────────────────────────
// Queda fija abajo de la pantalla. A medida que se scrollea, el reloj avanza
// de 07:00 a 06:00, se resalta la parada de la sección que se está viendo y
// su personaje salta; el resto se balancea suave.

export interface TimelineStop {
  id: string
  label: string
  /** hora (24 h; puede pasar de 24 para el día siguiente) */
  hour: number
  /** x en el stage donde arranca la sección */
  x: number
  img: string
  /** posición y tamaño del personaje, en coordenadas del diseño */
  charLeft: number
  charTop: number
  charSize: number
}

const BAR_WIDTH = 2197 // ancho de la barra en el diseño
const BAR_TOP = 758 // y desde donde empieza la capa (personajes + barra)
const BAR_LAYER_HEIGHT = 1028 - BAR_TOP

const pad = (n: number) => String(n).padStart(2, "0")

export function DayTimeline({
  stops,
  containerRef,
  scale,
  onGo,
}: {
  stops: TimelineStop[]
  containerRef: RefObject<HTMLDivElement | null>
  scale: number
  onGo: (id: string) => (e: React.MouseEvent) => void
}) {
  const [minutes, setMinutes] = useState(stops[0].hour * 60)
  const [active, setActive] = useState(0)
  const [vw, setVw] = useState(0)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const s = el.scrollLeft / scale
      const view = el.clientWidth / scale
      const maxS = Math.max(0, (el.scrollWidth - el.clientWidth) / scale)
      const anchors = stops.map((st) => Math.min(st.x, maxS))
      // reloj: interpolación entre la hora de cada parada
      let mins = stops[stops.length - 1].hour * 60
      for (let i = 0; i < stops.length - 1; i++) {
        if (s < anchors[i + 1]) {
          const span = anchors[i + 1] - anchors[i]
          const t = span > 0 ? Math.max(0, (s - anchors[i]) / span) : 1
          mins = (stops[i].hour + t * (stops[i + 1].hour - stops[i].hour)) * 60
          break
        }
      }
      setMinutes(mins)
      // parada activa: la última sección que ya ocupa media pantalla
      let a = 0
      anchors.forEach((x, i) => {
        if (x <= s + view * 0.5) a = i
      })
      setActive(a)
      setVw(window.innerWidth)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    el.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      el.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [containerRef, scale, stops])

  // La barra mantiene la altura del diseño; si la pantalla es más angosta que
  // la barra, se comprime a lo ancho (paradas más angostas y personajes un poco
  // más chicos, cada uno centrado sobre su parada).
  const barW = vw ? Math.min(BAR_WIDTH, vw / scale) : BAR_WIDTH
  const n = stops.length
  const designItemW = (BAR_WIDTH - 178 - 20) / n
  const itemW = (barW - 178 - 20) / n
  const k = Math.min(1, itemW / designItemW)
  const total = Math.floor(minutes) % (24 * 60)
  const clock = `${pad(Math.floor(total / 60))}:${pad(total % 60)}`

  return (
    <div
      className="pointer-events-none fixed bottom-0 left-0 z-40"
      style={{ width: barW, height: BAR_LAYER_HEIGHT, transform: `scale(${scale})`, transformOrigin: "bottom left" }}
    >
      {stops.map((st, i) => {
        const offset = st.charLeft + st.charSize / 2 - (178 + (i + 0.5) * designItemW)
        const size = st.charSize * k
        return (
        <div
          key={st.id}
          className="absolute"
          style={{
            left: 178 + (i + 0.5) * itemW + offset * k - size / 2,
            top: st.charTop - BAR_TOP + st.charSize - size,
            width: size,
            height: size,
          }}
        >
          <img
            alt=""
            src={st.img}
            className={`absolute inset-0 size-full object-cover transition-[scale,filter] duration-500 ${i === active ? "home-char-active scale-[1.15]" : "home-char-idle"}`}
            style={{
              animationDelay: i === active ? undefined : `${-i * 0.37}s`,
              filter: i === active ? "drop-shadow(0 0 14px rgba(56,195,5,0.9))" : "saturate(0.75)",
              transformOrigin: "50% 100%",
            }}
          />
        </div>
        )
      })}

      <div className="pointer-events-auto absolute bottom-0 left-0 flex h-[78px] w-full items-start border-t-[3px] border-solid border-[#38c305] bg-[#0b0d0a]">
        <div className="flex h-full w-[178px] shrink-0 items-center justify-center">
          <p className="font-[family-name:var(--font-cubano)] text-[38px] leading-[normal] text-[#38c305] tabular-nums" aria-live="off">
            {clock}
          </p>
        </div>
        <nav aria-label="Recorrido del día" className="flex h-full min-w-px flex-1 items-stretch pr-[20px]">
          {stops.map((st, i) => {
            const isActive = i === active
            return (
              <a
                key={st.id}
                href={`#${st.id}`}
                onClick={onGo(st.id)}
                aria-current={isActive ? "true" : undefined}
                className={`flex min-w-px flex-1 cursor-pointer flex-col items-center justify-center gap-[3px] transition-[opacity,background-color] duration-300 hover:opacity-100 ${isActive ? "bg-white/10 opacity-100" : "opacity-60 hover:bg-white/5"}`}
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.4) 0.813%, transparent 0.813%, transparent 25%, rgba(255,255,255,0.4) 25%, rgba(255,255,255,0.4) 25.813%, transparent 25.813%, transparent 50%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0.4) 50.813%, transparent 50.813%, transparent 75%, rgba(255,255,255,0.4) 75%, rgba(255,255,255,0.4) 75.813%, transparent 75.813%, transparent 100%)",
                }}
              >
                <span className="font-[family-name:var(--font-cubano)] text-[14px] leading-[normal] text-[#38c305]">
                  {pad(st.hour % 24)}:00
                </span>
                <span className={`font-[family-name:var(--font-grold-rounded)] text-[15px] leading-[normal] font-bold text-white ${isActive ? "underline decoration-[#38c305] decoration-2 underline-offset-4" : ""}`}>
                  {st.label}
                </span>
              </a>
            )
          })}
        </nav>
      </div>
    </div>
  )
}

// ─── Formulario "Quiero distribuir" ─────────────────────────────────────
// Se envía a /api/distribuir (que lo reenvía al webhook de n8n). Si sale
// bien, la tarjeta gira y muestra el mensaje de enviado.
export type FormStatus = "idle" | "sending" | "sent" | "error"

export function useDistribuirForm() {
  const [status, setStatus] = useState<FormStatus>("idle")
  const [error, setError] = useState("")

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === "sending") return
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    setStatus("sending")
    setError("")
    try {
      const res = await fetch("/api/distribuir", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; errores?: Record<string, string> }
      if (res.ok && json.ok) {
        setStatus("sent")
        return
      }
      const first = json.errores && Object.values(json.errores)[0]
      setError(first || `No pudimos enviarlo. Escribinos a ${MAIL_COMERCIAL}`)
      setStatus("error")
    } catch {
      setError(`No pudimos enviarlo. Escribinos a ${MAIL_COMERCIAL}`)
      setStatus("error")
    }
  }

  return { status, error, onSubmit, sent: status === "sent", sending: status === "sending" }
}

/** contenedor que gira 180° (de la cara del formulario a la de "enviado") */
export function FlipCard({
  flipped,
  className,
  style,
  front,
  back,
}: {
  flipped: boolean
  className?: string
  style?: CSSProperties
  front: ReactNode
  back: ReactNode
}) {
  return (
    <div className={className} style={{ perspective: 1800, ...style }}>
      <div
        className="relative size-full transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]"
        style={{ transformStyle: "preserve-3d", transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }} aria-hidden={flipped || undefined}>
          {front}
        </div>
        <div
          className="absolute inset-0"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          aria-hidden={!flipped || undefined}
          role="status"
        >
          {flipped ? back : null}
        </div>
      </div>
    </div>
  )
}

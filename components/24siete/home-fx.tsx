"use client"

// Efectos e interacciones de la home nueva (home-desktop.tsx / home-mobile.tsx):
// botones con hover, emojis animados en los títulos, videos en las fotos del
// lanzamiento, la barra del "Recorrido del día" y el formulario de distribuidores.

import { createPortal } from "react-dom"
import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type ReactNode, type RefObject } from "react"
import { LottieOverlay } from "./hover-title"
import { CODIGO_TIPO, MAIL_COMERCIAL, WHATSAPP_BOT } from "./home-data"
import { track, trackLead } from "@/lib/track"

const STAR = "/assets/home/assets-estrellas-0-2-1.webp"

// ─── Botón CTA (desktop) ────────────────────────────────────────────────
// Caja blanca con borde negro y sombra verde/negra, texto Cubano y dos
// estrellas. Todo va dentro del mismo link para que se mueva junto: al pasar
// el cursor se levanta (la sombra crece) y las estrellas giran; al hacer
// click se "hunde" sobre la sombra.
const SOON_EVENT = "24siete-tienda-pronto"
export const avisarTienda = () => {
  track("tienda_click")
  window.dispatchEvent(new Event(SOON_EVENT))
}

export function SoonToast() {
  const [visible, setVisible] = useState(false)
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
    let t = 0
    const show = () => {
      setVisible(true)
      clearTimeout(t)
      t = window.setTimeout(() => setVisible(false), 2600)
    }
    window.addEventListener(SOON_EVENT, show)
    return () => {
      window.removeEventListener(SOON_EVENT, show)
      clearTimeout(t)
    }
  }, [])
  if (!mounted) return null
  return createPortal(
    <div
      role="status"
      className={`pointer-events-none fixed left-1/2 top-[72px] z-[60] -translate-x-1/2 rounded-[14px] border-[3px] border-solid border-black bg-white px-[20px] py-[12px] font-[family-name:var(--font-cubano)] text-[18px] whitespace-nowrap text-black uppercase shadow-[-5px_5px_0px_0px_#38c305] transition-[opacity,translate] duration-300 ${visible ? "opacity-100" : "-translate-y-[12px] opacity-0"}`}
    >
      {visible ? "¡La tienda online llega pronto!" : ""}
    </div>,
    document.body,
  )
}

const TIPO_SIZES = {
  lg: { list: "mt-[6px] rounded-[12.988px] border-[2.165px] py-[6px]", item: "px-[16px] py-[10px] text-[18px]", arrow: "w-[14px]" },
  sm: { list: "mt-[3px] rounded-[6.014px] border-[1.002px] py-[3px]", item: "px-[8px] py-[5px] text-[11px]", arrow: "w-[8px]" },
}

export function TipoSelect({ options, cls, size }: { options: string[]; cls: string; size: keyof typeof TIPO_SIZES }) {
  const [value, setValue] = useState("")
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const id = useId()
  const z = TIPO_SIZES[size]

  useEffect(() => {
    if (!open) return
    const close = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("pointerdown", close)
    return () => document.removeEventListener("pointerdown", close)
  }, [open])

  const show = () => {
    setOpen(true)
    setActive(Math.max(0, options.indexOf(value)))
  }
  const pick = (i: number) => {
    setValue(options[i])
    setOpen(false)
  }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" || e.key === "Tab") return setOpen(false)
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault()
      if (!open) return show()
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : options.length - 1)) % options.length)
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      if (open) pick(active)
      else show()
    }
  }

  return (
    <div ref={root} className="relative w-full">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        aria-label="Tipo de comercio"
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKey}
        className={`${cls} flex cursor-pointer items-center justify-between gap-[8px] text-left ${open ? "border-[#42c80c]" : ""}`}
      >
        <span className={value ? "" : "text-black/45"}>{value || "Elegí"}</span>
        <svg viewBox="0 0 12 8" aria-hidden="true" className={`${z.arrow} shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          <path d="M1.5 1.5 6 6l4.5-4.5" fill="none" stroke="black" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <input name="tipo" value={value} required tabIndex={-1} aria-hidden="true" onChange={() => {}} className="pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-0" />
      {open && (
        <ul id={id} role="listbox" aria-label="Tipo de comercio" className={`absolute inset-x-0 top-full z-20 overflow-hidden border-solid border-black bg-white ${z.list}`}>
          {options.map((o, i) => (
            <li
              key={o}
              id={`${id}-${i}`}
              role="option"
              aria-selected={o === value}
              onClick={() => pick(i)}
              onMouseEnter={() => setActive(i)}
              className={`cursor-pointer font-[family-name:var(--font-grold-rounded)] text-black ${z.item} ${i === active || o === value ? "bg-[#42c80c]" : ""}`}
            >
              {o}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function PlayButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Ver video"
      className="absolute left-1/2 top-1/2 flex size-[40px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-[2px] border-solid border-black bg-white shadow-[-3px_3px_0px_0px_#38c305] transition-transform active:scale-90"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-[3px] size-[18px]">
        <path d="M7 4.8v14.4a1 1 0 0 0 1.52.85l11.5-7.2a1 1 0 0 0 0-1.7L8.52 3.95A1 1 0 0 0 7 4.8Z" fill="black" stroke="black" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </button>
  )
}

export function VideoPopup({ src, onClose }: { src: string | null; onClose: () => void }) {
  useEffect(() => {
    if (!src) return
    track("video_play", { video_url: src })
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [src, onClose])
  if (!src) return null
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label="Video" onClick={onClose} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-[20px]">
      <div className="relative" onClick={(e) => e.stopPropagation()}>
        <video src={src} autoPlay controls playsInline className="block max-h-[85vh] max-w-[90vw] rounded-[14px] border-[3px] border-solid border-black shadow-[-6px_6px_0px_0px_#38c305]" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar video"
          className="absolute -right-[14px] -top-[14px] flex size-[42px] cursor-pointer items-center justify-center rounded-full border-[3px] border-solid border-black bg-white font-[family-name:var(--font-cubano)] text-[20px] text-black shadow-[-3px_3px_0px_0px_#38c305]"
        >
          ✕
        </button>
      </div>
    </div>,
    document.body,
  )
}

export function CtaButton({
  label,
  left,
  top,
  textWidth,
  starsX,
}: {
  label: string
  left: number
  top: number
  textWidth: number
  /** x de cada estrella, relativa al botón */
  starsX: [number, number]
}) {
  return (
    <button
      type="button"
      onClick={avisarTienda}
      aria-label={label}
      className="group/cta absolute z-[5] block cursor-pointer transition-transform duration-200 ease-out hover:translate-x-[3px] hover:-translate-y-[3px] active:-translate-x-[3px] active:translate-y-[3px]"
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
    </button>
  )
}

// ─── Emojis animados al pasar el cursor ─────────────────────────────────
// Los mismos Lottie que usaba la página vieja en sus títulos. Se ubican en %
// sobre el contenedor (que tiene que ser position: relative/absolute).
const EMOJI_SPOTS = [
  { top: "0%", left: "2%", k: 1.0, rot: -12 },
  { top: "-4%", left: "36%", k: 0.85, rot: 9 },
  { top: "4%", left: "62%", k: 1.1, rot: -8 },
  { top: "62%", left: "16%", k: 0.8, rot: 14 },
  { top: "58%", left: "68%", k: 0.95, rot: 6 },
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
    <h2
      className={className}
      style={style}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
      <HoverEmojis src={emoji} hovered={hovered} size={size} />
    </h2>
  )
}

export function useSaludo() {
  const [saludo, setSaludo] = useState("¡Buenas!")
  useEffect(() => {
    const h = new Date().getHours()
    setSaludo(h >= 6 && h < 13 ? "¡Buenos días!" : h >= 13 && h < 20 ? "¡Buenas tardes!" : h >= 20 || h < 1 ? "¡Buenas noches!" : "¡Trasnochando!")
  }, [])
  return saludo
}

// ─── Video al pasar el cursor por una foto ──────────────────────────────
// Se monta dentro de la tarjeta (encima de la foto): escucha el hover del
// elemento padre, reproduce el video (sin sonido) y al salir lo pausa y lo
// vuelve al principio. El archivo recién se descarga en el primer hover.
export function HoverVideo({ src, onOpen, className = "" }: { src: string; onOpen: (src: string) => void; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)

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
      setPos(null)
      video.pause()
      video.currentTime = 0
    }
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    const open = () => onOpen(src)
    host.classList.add("home-cursor-play")
    host.addEventListener("mouseenter", enter)
    host.addEventListener("mouseleave", leave)
    host.addEventListener("mousemove", move)
    host.addEventListener("click", open)
    return () => {
      host.removeEventListener("mouseenter", enter)
      host.removeEventListener("mouseleave", leave)
      host.removeEventListener("mousemove", move)
      host.removeEventListener("click", open)
    }
  }, [onOpen, src])

  return (
    <>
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
    {pos &&
      createPortal(
        <div
          className="pointer-events-none fixed z-[60] rounded-[10px] border-[2px] border-solid border-black bg-white px-[10px] py-[6px] font-[family-name:var(--font-cubano)] text-[13px] whitespace-nowrap text-black uppercase shadow-[-3px_3px_0px_0px_#38c305]"
          style={{ left: pos.x + 18, top: pos.y + 18 }}
        >
          Hacé clic y miralo más grande
        </div>,
        document.body,
      )}
    </>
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
const clockOf = (minutes: number) => {
  const total = Math.floor(minutes) % (24 * 60)
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`
}

function dayState(stops: { hour: number }[], anchors: number[], s: number, view: number) {
  let mins = stops[stops.length - 1].hour * 60
  for (let i = 0; i < stops.length - 1; i++) {
    if (s < anchors[i + 1]) {
      const span = anchors[i + 1] - anchors[i]
      const t = span > 0 ? Math.max(0, (s - anchors[i]) / span) : 1
      mins = (stops[i].hour + t * (stops[i + 1].hour - stops[i].hour)) * 60
      break
    }
  }
  let active = 0
  anchors.forEach((x, i) => {
    if (x <= s + view * 0.5) active = i
  })
  return { mins, active }
}

export function DayTimeline({
  stops,
  containerRef,
  scale: scaleProp,
  onGo,
}: {
  stops: TimelineStop[]
  containerRef: RefObject<HTMLDivElement | null>
  scale: number | null
  onGo: (id: string) => (e: React.MouseEvent) => void
}) {
  const scale = scaleProp ?? 1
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
      const st = dayState(stops, stops.map((p) => Math.min(p.x, maxS)), s, view)
      setMinutes(st.mins)
      setActive(st.active)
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
  const clock = clockOf(minutes)

  return (
    <div
      className="pointer-events-none fixed bottom-0 left-0 z-40"
      style={{ width: barW, height: BAR_LAYER_HEIGHT, transform: `scale(${scaleProp ?? "var(--hs-d, 1)"})`, transformOrigin: "bottom left" }}
    >
      {stops.map((st, i) => {
        const offset = st.charLeft + st.charSize / 2 - (178 + (i + 0.5) * designItemW)
        const sizeK = st.charSize * k
        const size = sizeK * 0.85
        return (
        <div
          key={st.id}
          className="absolute"
          style={{
            left: 178 + (i + 0.5) * itemW + offset * k - size / 2,
            top: st.charTop - BAR_TOP + st.charSize - sizeK,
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

export interface MobileStop {
  id: string
  label: string
  hour: number
  y: number
  img: string
}

export const MOBILE_BAR_H = 52

export function MobileDayBar({
  stops,
  stageRef,
  scale,
  stageHeight,
}: {
  stops: MobileStop[]
  stageRef: RefObject<HTMLDivElement | null>
  scale: number
  stageHeight: number
}) {
  const [minutes, setMinutes] = useState(stops[0].hour * 60)
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const view = (window.innerHeight - MOBILE_BAR_H) / scale
      const s = (MOBILE_BAR_H - el.getBoundingClientRect().top) / scale
      const maxS = Math.max(0, stageHeight - view)
      const st = dayState(stops, stops.map((p) => Math.min(p.y, maxS)), s, view)
      setMinutes(st.mins)
      setActive(st.active)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [stageRef, scale, stageHeight, stops])

  const go = (y: number) => {
    setOpen(false)
    const el = stageRef.current
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + y * scale - MOBILE_BAR_H, behavior: "smooth" })
  }

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-40 flex items-center border-b-[2px] border-solid border-[#38c305] bg-[#0b0d0a]" style={{ height: MOBILE_BAR_H }}>
        <div className="flex w-[64px] shrink-0 flex-col items-center justify-center gap-[3px]">
          <p className="font-[family-name:var(--font-cubano)] text-[18px] leading-none text-[#38c305] tabular-nums">{clockOf(minutes)}</p>
          <p className="font-[family-name:var(--font-grold-rounded)] text-[9px] leading-none font-bold text-white">{stops[active].label}</p>
        </div>
        <nav aria-label="Recorrido del día" className="flex h-full min-w-0 flex-1 items-center">
          {stops.map((st, i) => (
            <button
              key={st.id}
              type="button"
              onClick={() => go(st.y)}
              aria-label={st.label}
              aria-current={i === active ? "true" : undefined}
              className="flex h-full min-w-0 flex-1 cursor-pointer items-center justify-center"
            >
              <img
                alt=""
                src={st.img}
                className={`size-[30px] object-contain transition-[scale,filter] duration-500 ${i === active ? "home-char-active scale-[1.2]" : "home-char-idle"}`}
                style={{
                  animationDelay: i === active ? undefined : `${-i * 0.37}s`,
                  filter: i === active ? "drop-shadow(0 0 6px rgba(56,195,5,0.9))" : "saturate(0.75)",
                  transformOrigin: "50% 100%",
                }}
              />
            </button>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          className="flex h-full w-[44px] shrink-0 cursor-pointer flex-col items-center justify-center gap-[5px]"
        >
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-[2.5px] w-[22px] rounded-full bg-[#38c305]" />
          ))}
        </button>
      </div>
      {open && (
        <nav aria-label="Secciones" className="fixed inset-x-0 z-40 border-b-[2px] border-solid border-[#38c305] bg-[#0b0d0a] py-[6px]" style={{ top: MOBILE_BAR_H }}>
          {stops.map((st, i) => (
            <button
              key={st.id}
              type="button"
              onClick={() => go(st.y)}
              className="flex w-full cursor-pointer items-center gap-[12px] px-[20px] py-[9px] text-left"
            >
              <span className="font-[family-name:var(--font-cubano)] text-[14px] text-[#38c305] tabular-nums">{pad(st.hour % 24)}:00</span>
              <span className={`font-[family-name:var(--font-cubano)] text-[18px] uppercase ${i === active ? "text-[#38c305]" : "text-white"}`}>{st.label}</span>
            </button>
          ))}
        </nav>
      )}
    </>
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
        trackLead("quiero_distribuir", data.tipo)
        track("whatsapp_click", { tipo_comercio: data.tipo })
        const texto = `¡Hola! Vengo de la web de 24SIETE y quiero sumarme como ${data.tipo.toLowerCase()}. Soy ${data.nombre.trim()} de ${data.comercio.trim()}, de ${data.localidad.trim()}. ${CODIGO_TIPO[data.tipo]}`
        window.location.href = `https://wa.me/${WHATSAPP_BOT}?text=${encodeURIComponent(texto)}`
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

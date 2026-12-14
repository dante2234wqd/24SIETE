"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useMusic } from "./music-provider"
import { INSTAGRAM_URL } from "./social-links"
import { HOME_FAQS, MAIL_COMERCIAL, MAIL_INFO, submitDistribuir } from "./home-data"

const imgImage12 = "/assets/home/image-1-2.webp";
const imgLogoStroke1 = "/assets/home/logo-stroke-1.webp";
const imgPersonajeTienda1 = "/assets/home/personaje-tienda-1.webp";
const imgPersonajeAyuda1 = "/assets/home/personaje-ayuda-1.webp";
const imgPersonajeDistribui1 = "/assets/home/personaje-distribui-1.webp";
const imgPersonajeInicio1 = "/assets/home/personaje-inicio-1.webp";
const imgPersonajeLanzamiento1 = "/assets/home/personaje-lanzamiento-1.webp";
const imgPersonajeSeguimos1 = "/assets/home/personaje-seguimos-1.webp";
const imgPersonajeSomos1 = "/assets/home/personaje-somos-1.webp";
const imgAssetsEstrellas021 = "/assets/home/assets-estrellas-0-2-1.webp";
const imgMascotaEnElGym = "/assets/home/mascota-en-el-gym.webp";
const imgMascotaConElBajon = "/assets/home/mascota-con-el-bajon.webp";
const imgMascotaConFiaca = "/assets/home/mascota-con-fiaca.webp";
const imgMascotaTentada = "/assets/home/mascota-tentada.webp";
const imgFondoPuntos1 = "/assets/home/fondo-puntos-1.webp";
const imgLaMascota24SieteBailandoEnLaFiestaDeLanzamiento = "/assets/home/la-mascota-2-4-siete-bailando-en-la-fiesta-de-lanzamiento.webp";
const imgDisplaysDeAlfajores24SieteNegrosYBlancosConLaCiudadDeFondo = "/assets/home/displays-de-alfajores-2-4-siete-negros-y-blancos-con-la-ciudad-de-fondo.webp";
const imgInvitadoJugandoAlMemotest24SieteEnUnaPantalla = "/assets/home/invitado-jugando-al-memotest-2-4-siete-en-una-pantalla.webp";
const imgInvitadaJugandoALaMaquinaDePremios24Siete = "/assets/home/invitada-jugando-a-la-maquina-de-premios-2-4-siete.webp";
const imgInvitadoProbandoUnAlfajor24SieteDuranteUnaEntrevista = "/assets/home/invitado-probando-un-alfajor-2-4-siete-durante-una-entrevista.webp";
const imgLaMascota24SieteBailandoEnLaFiestaDeLanzamiento1 = "/assets/home/la-mascota-2-4-siete-bailando-en-la-fiesta-de-lanzamiento-1.webp";
const imgInvitadoPosandoEnElPhotocallDe24Siete = "/assets/home/invitado-posando-en-el-photocall-de-2-4-siete.webp";
const imgScreenshot20261130At21930Pm1 = "/assets/home/screenshot-2-0-2-6-1-1-3-0-at-2-1-9-3-0-pm-1.webp";
const imgFabrica = "/assets/home/fabrica.webp";
const imgFondoPuntosVerdes1 = "/assets/home/fondo-puntos-verdes-1.webp";
const img24Siete00651 = "/assets/home/2-4-siete-0-0-6-5-1.webp";
const imgImg37391 = "/assets/home/img-3-7-3-9-1.webp";
const imgLogo25 = "/assets/home/logo-2-5.webp";
const imgBlancoSinCaja1 = "/assets/home/blanco-sin-caja-1.webp";
const imgNegroSinCaja1 = "/assets/home/negro-sin-caja-1.webp";
const imgLogoFondoBlanco1 = "/assets/home/logo-fondo-blanco-1.webp";
const img24Siete00521 = "/assets/home/2-4-siete-0-0-5-2-1.webp";
const imgVector28 = "/assets/home/vector-2-8.svg";
const imgVector30 = "/assets/home/vector-3-0.svg";
const imgVector31 = "/assets/home/vector-3-1.svg";
const imgVector29 = "/assets/home/vector-2-9.svg";
const imgVector = "/assets/home/vector.svg";
const imgVector1 = "/assets/home/vector-1.svg";
const imgMaskGroup = "/assets/home/mask-group.svg";
const imgComponent1 = "/assets/home/component-1.svg";
const imgComponent2 = "/assets/home/component-2.svg";
const imgComponent3 = "/assets/home/component-3.svg";
const imgComponent4 = "/assets/home/component-4.svg";
const imgComponent5 = "/assets/home/component-5.svg";
const imgComponent6 = "/assets/home/component-6.svg";
const imgManualDeUsoMascota24Siete12 = "/assets/home/manual-de-uso-mascota-2-4-siete-1-2.svg";
const imgEllipse1 = "/assets/home/ellipse-1.svg";
const imgVector2 = "/assets/home/vector-2.svg";
const imgVector33 = "/assets/home/vector-3-3.svg";
const imgVector32 = "/assets/home/vector-3-2.svg";

// ─────────────────────────────────────────────────
//  24SIETE — Home desktop (Figma "Frame 9")
//  Stage fijo de 11607 × 1028 (las medidas del frame), escalado por
//  altura y con scroll horizontal, igual que la landing anterior.
//  Las posiciones son las del diseño: no tocar sin mirar el Figma.
// ─────────────────────────────────────────────────

const STAGE_WIDTH = 11607
const STAGE_HEIGHT = 1028

// x (en unidades del stage) donde arranca cada parada del "Recorrido del día"
const SECTION_X: Record<string, number> = {
  inicio: 0,
  tienda: 1320,
  somos: 2919,
  distribui: 4400,
  lanzamiento: 5903,
  ayuda: 8097,
  denuevo: 9871,
}

export default function HomeDesktop() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const { isPlaying, toggle } = useMusic()
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  useEffect(() => {
    const update = () => setScale(window.innerHeight / STAGE_HEIGHT)
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  // la rueda vertical del mouse mueve la página hacia los costados
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault()
        container.scrollLeft += e.deltaY
      }
    }
    container.addEventListener("wheel", onWheel, { passive: false })
    return () => container.removeEventListener("wheel", onWheel)
  }, [])

  const goTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    containerRef.current?.scrollTo({ left: SECTION_X[id] * scale, behavior: "smooth" })
  }

  return (
    <div
      ref={containerRef}
      className="overflow-x-auto overflow-y-hidden hide-scrollbar"
      style={{ width: "100vw", height: "100vh" }}
    >
      <div style={{ position: "relative", width: STAGE_WIDTH * scale, height: STAGE_HEIGHT * scale }}>
    <div
      className="bg-white absolute left-0 top-0 overflow-hidden"
      style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, transform: `scale(${scale})`, transformOrigin: "top left" }}
    >
      <div className="absolute bg-[#efefef] h-[1225px] left-[2919px] top-[-32px] w-[2993px]" />
      <div className="absolute bg-white h-[1200px] left-[-307px] top-[-153px] w-[3226px]" />
      <div className="absolute h-[955px] left-0 top-[-2px] w-[1320px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-full left-[-32.78%] max-w-none top-0 w-[132.53%]" src={imgImage12} />
        </div>
      </div>
      <div className="absolute flex inset-[196px_11215.79px_776.33px_115px] items-center justify-center" style={{ containerType: "size" }}>
        <div className="flex-none h-[hypot(0.941399cqw,64.3051cqh)] rotate-[-4.15deg] w-[hypot(99.0586cqw,-35.6949cqh)]">
          <div className="bg-[#0b0d0a] relative rounded-[10px] shadow-[-3.588px_3.588px_0px_0px_white,-3.588px_3.588px_0px_2.392px_#231f20] size-full" />
        </div>
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={isPlaying ? "Pausar la música" : "Activar la música"}
        aria-pressed={isPlaying}
        className="absolute contents left-[181px] top-[85px] cursor-pointer"
      >
        <span className="absolute bg-[black] h-[35.941px] left-[181px] right-[11257.19px] rounded-[7.624px] shadow-[-4.356px_4.356px_0px_0px_white,-4.356px_4.356px_0px_2.723px_black] top-[85px]" />
        <span className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[219.12px] not-italic text-[12.373px] text-[color:#ededea] top-[calc(50%-410.49px)] tracking-[0.8749px] uppercase whitespace-nowrap">
          <span className="leading-[12.373px]">activa LA MÚSICA</span>
        </span>
      </button>
      <div className="-translate-y-1/2 absolute flex h-[36.594px] items-center justify-center left-[126.84px] top-[calc(50%-290.94px)] w-[256.55px]">
        <div className="flex-none rotate-[-4.4deg]">
          <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative text-[#38c305] text-[16.182px] tracking-[0.7058px] uppercase whitespace-nowrap">
            <p className="leading-[16.182px]">¡bUENAS!¿Ganas de algo rico?</p>
          </div>
        </div>
      </div>
      <Link href="/" aria-label="24SIETE — ir al inicio" className="absolute left-[83px] size-[125px] top-[39px]">
        <img alt="24SIETE" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLogoStroke1} />
      </Link>
      <div className="absolute bg-[#0b0d0a] border-[#38c305] border-solid border-t-[length:3px] bottom-0 content-stretch flex h-[78px] items-start left-0 right-[9410px]">
        <div className="content-stretch flex h-full items-center justify-center relative shrink-0 w-[178px]">
          <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:#38c305] text-[length:38px] text-center whitespace-nowrap">
            <p className="leading-[normal]">07:00</p>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start justify-center min-w-px pr-[20px] relative">
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px relative w-full">
            <div className="content-stretch cursor-pointer flex flex-[1_0_0] items-start justify-center min-h-px relative w-full">
              <a className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-full items-center justify-center min-w-px pb-[20.5px] pt-[19.5px] relative" href="#inicio" onClick={goTo("inicio")} style={{ backgroundImage: "linear-gradient(90deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.4) 0.81301%, rgba(255, 255, 255, 0) 0.81301%, rgba(255, 255, 255, 0) 25%, rgba(255, 255, 255, 0.4) 25%, rgba(255, 255, 255, 0.4) 25.813%, rgba(255, 255, 255, 0) 25.813%, rgba(255, 255, 255, 0) 50%, rgba(255, 255, 255, 0.4) 50%, rgba(255, 255, 255, 0.4) 50.813%, rgba(255, 255, 255, 0) 50.813%, rgba(255, 255, 255, 0) 75%, rgba(255, 255, 255, 0.4) 75%, rgba(255, 255, 255, 0.4) 75.813%, rgba(255, 255, 255, 0) 75.813%, rgba(255, 255, 255, 0) 100%), linear-gradient(90deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.11) 100%)" }}>
                <div className="content-stretch flex flex-col items-start relative shrink-0">
                  <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:#38c305] text-[length:14px] text-left whitespace-nowrap">
                    <p className="cursor-pointer leading-[normal]">07:00</p>
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[color:white] text-[length:15px] text-center whitespace-nowrap">
                  <p className="cursor-pointer leading-[normal]">Inicio</p>
                </div>
              </a>
              <a className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-full items-center justify-center min-w-px opacity-[0.7] pb-[20.5px] pt-[19.5px] relative" href="#tienda" onClick={goTo("tienda")} style={{ backgroundImage: "linear-gradient(90deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.4) 0.81301%, rgba(255, 255, 255, 0) 0.81301%, rgba(255, 255, 255, 0) 25%, rgba(255, 255, 255, 0.4) 25%, rgba(255, 255, 255, 0.4) 25.813%, rgba(255, 255, 255, 0) 25.813%, rgba(255, 255, 255, 0) 50%, rgba(255, 255, 255, 0.4) 50%, rgba(255, 255, 255, 0.4) 50.813%, rgba(255, 255, 255, 0) 50.813%, rgba(255, 255, 255, 0) 75%, rgba(255, 255, 255, 0.4) 75%, rgba(255, 255, 255, 0.4) 75.813%, rgba(255, 255, 255, 0) 75.813%, rgba(255, 255, 255, 0) 100%)" }}>
                <div className="content-stretch flex flex-col items-start relative shrink-0">
                  <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:#38c305] text-[length:14px] text-left whitespace-nowrap">
                    <p className="cursor-pointer leading-[normal]">11:00</p>
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[color:white] text-[length:15px] text-center whitespace-nowrap">
                  <p className="cursor-pointer leading-[normal]">Tienda</p>
                </div>
              </a>
              <a className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-full items-center justify-center min-w-px opacity-[0.7] pb-[20.5px] pt-[19.5px] relative" href="#somos" onClick={goTo("somos")} style={{ backgroundImage: "linear-gradient(90deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.4) 0.81301%, rgba(255, 255, 255, 0) 0.81301%, rgba(255, 255, 255, 0) 25%, rgba(255, 255, 255, 0.4) 25%, rgba(255, 255, 255, 0.4) 25.813%, rgba(255, 255, 255, 0) 25.813%, rgba(255, 255, 255, 0) 50%, rgba(255, 255, 255, 0.4) 50%, rgba(255, 255, 255, 0.4) 50.813%, rgba(255, 255, 255, 0) 50.813%, rgba(255, 255, 255, 0) 75%, rgba(255, 255, 255, 0.4) 75%, rgba(255, 255, 255, 0.4) 75.813%, rgba(255, 255, 255, 0) 75.813%, rgba(255, 255, 255, 0) 100%)" }}>
                <div className="content-stretch flex flex-col items-start relative shrink-0">
                  <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:#38c305] text-[length:14px] text-left whitespace-nowrap">
                    <p className="cursor-pointer leading-[normal]">15:00</p>
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[color:white] text-[length:15px] text-center whitespace-nowrap">
                  <p className="cursor-pointer leading-[normal]">Somos</p>
                </div>
              </a>
              <a className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-full items-center justify-center min-w-px opacity-[0.7] pb-[20.5px] pt-[19.5px] relative" href="#distribui" onClick={goTo("distribui")} style={{ backgroundImage: "linear-gradient(90deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.4) 0.81301%, rgba(255, 255, 255, 0) 0.81301%, rgba(255, 255, 255, 0) 25%, rgba(255, 255, 255, 0.4) 25%, rgba(255, 255, 255, 0.4) 25.813%, rgba(255, 255, 255, 0) 25.813%, rgba(255, 255, 255, 0) 50%, rgba(255, 255, 255, 0.4) 50%, rgba(255, 255, 255, 0.4) 50.813%, rgba(255, 255, 255, 0) 50.813%, rgba(255, 255, 255, 0) 75%, rgba(255, 255, 255, 0.4) 75%, rgba(255, 255, 255, 0.4) 75.813%, rgba(255, 255, 255, 0) 75.813%, rgba(255, 255, 255, 0) 100%)" }}>
                <div className="content-stretch flex flex-col items-start relative shrink-0">
                  <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:#38c305] text-[length:14px] text-left whitespace-nowrap">
                    <p className="cursor-pointer leading-[normal]">19:00</p>
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[color:white] text-[length:15px] text-center whitespace-nowrap">
                  <p className="cursor-pointer leading-[normal]">Distribuí</p>
                </div>
              </a>
              <a className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-full items-center justify-center min-w-px opacity-[0.7] pb-[20.5px] pt-[19.5px] relative" href="#lanzamiento" onClick={goTo("lanzamiento")} style={{ backgroundImage: "linear-gradient(90deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.4) 0.81301%, rgba(255, 255, 255, 0) 0.81301%, rgba(255, 255, 255, 0) 25%, rgba(255, 255, 255, 0.4) 25%, rgba(255, 255, 255, 0.4) 25.813%, rgba(255, 255, 255, 0) 25.813%, rgba(255, 255, 255, 0) 50%, rgba(255, 255, 255, 0.4) 50%, rgba(255, 255, 255, 0.4) 50.813%, rgba(255, 255, 255, 0) 50.813%, rgba(255, 255, 255, 0) 75%, rgba(255, 255, 255, 0.4) 75%, rgba(255, 255, 255, 0.4) 75.813%, rgba(255, 255, 255, 0) 75.813%, rgba(255, 255, 255, 0) 100%)" }}>
                <div className="content-stretch flex flex-col items-start relative shrink-0">
                  <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:#38c305] text-[length:14px] text-left whitespace-nowrap">
                    <p className="cursor-pointer leading-[normal]">23:00</p>
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[color:white] text-[length:15px] text-center whitespace-nowrap">
                  <p className="cursor-pointer leading-[normal]">Lanzamiento</p>
                </div>
              </a>
              <a className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-full items-center justify-center min-w-px opacity-[0.7] pb-[20.5px] pt-[19.5px] relative" href="#ayuda" onClick={goTo("ayuda")} style={{ backgroundImage: "linear-gradient(90deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.4) 0.81301%, rgba(255, 255, 255, 0) 0.81301%, rgba(255, 255, 255, 0) 25%, rgba(255, 255, 255, 0.4) 25%, rgba(255, 255, 255, 0.4) 25.813%, rgba(255, 255, 255, 0) 25.813%, rgba(255, 255, 255, 0) 50%, rgba(255, 255, 255, 0.4) 50%, rgba(255, 255, 255, 0.4) 50.813%, rgba(255, 255, 255, 0) 50.813%, rgba(255, 255, 255, 0) 75%, rgba(255, 255, 255, 0.4) 75%, rgba(255, 255, 255, 0.4) 75.813%, rgba(255, 255, 255, 0) 75.813%, rgba(255, 255, 255, 0) 100%)" }}>
                <div className="content-stretch flex flex-col items-start relative shrink-0">
                  <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:#38c305] text-[length:14px] text-left whitespace-nowrap">
                    <p className="cursor-pointer leading-[normal]">03:00</p>
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[color:white] text-[length:15px] text-center whitespace-nowrap">
                  <p className="cursor-pointer leading-[normal]">Ayuda</p>
                </div>
              </a>
              <a className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] h-full items-center justify-center min-w-px opacity-[0.7] pb-[20.5px] pt-[19.5px] relative" href="#denuevo" onClick={goTo("denuevo")} style={{ backgroundImage: "linear-gradient(90deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.4) 0.81301%, rgba(255, 255, 255, 0) 0.81301%, rgba(255, 255, 255, 0) 25%, rgba(255, 255, 255, 0.4) 25%, rgba(255, 255, 255, 0.4) 25.813%, rgba(255, 255, 255, 0) 25.813%, rgba(255, 255, 255, 0) 50%, rgba(255, 255, 255, 0.4) 50%, rgba(255, 255, 255, 0.4) 50.813%, rgba(255, 255, 255, 0) 50.813%, rgba(255, 255, 255, 0) 75%, rgba(255, 255, 255, 0.4) 75%, rgba(255, 255, 255, 0.4) 75.813%, rgba(255, 255, 255, 0) 75.813%, rgba(255, 255, 255, 0) 100%)" }}>
                <div className="content-stretch flex flex-col items-start relative shrink-0">
                  <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:#38c305] text-[length:14px] text-left whitespace-nowrap">
                    <p className="cursor-pointer leading-[normal]">06:00</p>
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[color:white] text-[length:15px] text-center whitespace-nowrap">
                  <p className="cursor-pointer leading-[normal]">Seguinos</p>
                </div>
              </a>
            </div>
            <div className="absolute inset-[-130.67%_89.66%_92%_3.95%]" />
          </div>
        </div>
      </div>
      <div className="absolute left-[538px] size-[147px] top-[835px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPersonajeTienda1} />
      </div>
      <div className="absolute left-[1672px] size-[159px] top-[830px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPersonajeAyuda1} />
      </div>
      <div className="absolute left-[1095px] size-[163px] top-[816px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPersonajeDistribui1} />
      </div>
      <div className="absolute left-[218px] size-[237px] top-[791px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPersonajeInicio1} />
      </div>
      <div className="absolute left-[1405px] size-[132px] top-[836px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPersonajeLanzamiento1} />
      </div>
      <div className="absolute left-[1952px] size-[170px] top-[800px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPersonajeSeguimos1} />
      </div>
      <div className="absolute left-[805px] size-[170px] top-[805px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPersonajeSomos1} />
      </div>
      <div className="absolute pointer-events-none h-[13.67px] left-[207.14px] top-[96.98px] w-[12.09px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAssetsEstrellas021} />
      </div>
      <div className="absolute pointer-events-none h-[13.67px] left-[334.56px] top-[96.98px] w-[12.09px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAssetsEstrellas021} />
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] h-[360.62px] justify-center leading-[0] left-[111px] not-italic text-[0px] text-white top-[415.31px] tracking-[-0.8445px] uppercase w-[494px] whitespace-pre-wrap">
        <p className="mb-0 text-[105.387px] text-black">
          <span className="leading-[65.874px]">cuando</span>
          <span className="leading-[91.211px]">{` `}</span>
        </p>
        <p className="leading-[86px] mb-0 text-[105.387px] text-black">{`te pinte `}</p>
        <p className="leading-[117px] text-[148.64px]">estoy</p>
      </div>
      <Link href="/donde-estamos" aria-label="Lo quiero ya" className="absolute bg-white border-3 border-black border-solid inset-[753px_11074px_215px_119px] rounded-[14px] shadow-[-4px_4px_0px_0px_#38c305,-4px_4px_0px_2.5px_#231f20]" />
      <Link href="/donde-estamos" aria-label="Quiero mi 24SIETE" className="absolute bg-white border-3 border-black border-solid inset-[693px_9706px_275px_1487px] rounded-[14px] shadow-[-4px_4px_0px_0px_#38c305,-4px_4px_0px_2.5px_#231f20]" />
      <Link href="/donde-estamos" aria-label="Quiero comprar" className="absolute bg-white border-3 border-black border-solid inset-[754px_8180px_214px_3013px] rounded-[14px] shadow-[-4px_4px_0px_0px_#38c305,-4px_4px_0px_2.5px_#231f20]" />
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute pointer-events-none flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[calc(50%-5479.83px)] not-italic text-[28.751px] text-black text-center top-[calc(50%+267.38px)] tracking-[1.4376px] uppercase w-[230.58px]">
        <p className="leading-[40.251px]">lo quiero ya</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute pointer-events-none flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[calc(50%-4112px)] not-italic text-[28.751px] text-black text-center top-[calc(50%+207.5px)] tracking-[1.4376px] uppercase w-[273px]">
        <p className="leading-[40.251px]">Quiero mi 24siete</p>
      </div>
      <div className="absolute pointer-events-none h-[53.68px] left-[1511px] top-[696px] w-[47.477px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAssetsEstrellas021} />
      </div>
      <div className="absolute pointer-events-none h-[53.68px] left-[173px] top-[756px] w-[47.477px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAssetsEstrellas021} />
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute pointer-events-none flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[calc(50%-2586px)] not-italic text-[28.751px] text-black text-center top-[calc(50%+268.5px)] tracking-[1.4376px] uppercase w-[273px]">
        <p className="leading-[40.251px]">Quiero comprar</p>
      </div>
      <div className="absolute pointer-events-none h-[53.68px] left-[430.52px] top-[756px] w-[47.477px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAssetsEstrellas021} />
      </div>
      <div className="absolute pointer-events-none h-[53.68px] left-[1828.52px] top-[696px] w-[47.477px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAssetsEstrellas021} />
      </div>
      <div className="absolute pointer-events-none h-[53.68px] left-[3037px] top-[757px] w-[47.477px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAssetsEstrellas021} />
      </div>
      <div className="absolute pointer-events-none h-[53.68px] left-[3354.52px] top-[757px] w-[47.477px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAssetsEstrellas021} />
      </div>
      <div className="absolute flex h-[52.217px] items-center justify-center left-[1040px] right-[10384.47px] top-[199px]" style={{ containerType: "size" }}>
        <div className="flex-none h-[hypot(-2.07147cqw,54.6083cqh)] rotate-[7.55deg] w-[hypot(97.9285cqw,45.3917cqh)]">
          <div className="drop-shadow-[-0.859px_0.859px_0px_#00000059] relative size-full" />
        </div>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-grold-rounded)] h-[115px] justify-center leading-[0] left-[115px] not-italic text-[29.427px] text-black top-[662.5px] uppercase w-[434px]">
        <p className="leading-[29px] mb-0">70g de actitud</p>
        <p className="leading-[29px] mb-0">Galletita crocante</p>
        <p className="leading-[29px] mb-0">Mucho chocolate</p>
        <p className="leading-[29px]">Súper dulce de leche</p>
      </div>
      <div className="absolute flex h-[437.14px] items-center justify-center left-[4082.23px] top-[-153px] w-[417.654px]">
        <div className="-scale-y-100 flex-none rotate-[152.56deg]">
          <div className="h-[339.823px] relative w-[294.162px]">
            <div className="absolute inset-[-5.59%_-6.46%]">
              <img alt="" className="block max-w-none size-full" src={imgVector28} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[461.841px] items-center justify-center left-[4020.54px] top-[742.86px] w-[458.892px]">
        <div className="flex-none rotate-[-139.5deg]">
          <div className="h-[339.823px] relative w-[313.248px]">
            <div className="absolute inset-[-5.59%_-6.07%]">
              <img alt="" className="block max-w-none size-full" src={imgVector30} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[358.729px] items-center justify-center left-[3464.94px] top-[772px] w-[315.398px]">
        <div className="flex-none rotate-[176.15deg]">
          <div className="h-[339.823px] relative w-[293.263px]">
            <div className="absolute inset-[-5.59%_-6.48%]">
              <img alt="" className="block max-w-none size-full" src={imgVector31} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[442.733px] items-center justify-center left-[3263.34px] top-[-99.24px] w-[401.807px]">
        <div className="-scale-y-100 flex-none rotate-[-163.63deg]">
          <div className="h-[370.39px] relative w-[310px]">
            <div className="absolute inset-[-5.13%_-6.13%]">
              <img alt="" className="block max-w-none size-full" src={imgVector29} />
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-grold-rounded)] h-[78px] justify-center leading-[0] left-[1477px] not-italic text-[29.427px] text-black top-[581px] w-[434px]">
        <p className="leading-[29px]">{`Relleno con súper dulce de leche y baño de respostería blanco. `}</p>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[1471px] not-italic text-[105.39px] text-[color:#0b0d0a] top-[264px] whitespace-nowrap">
        <p className="leading-[100px] mb-0 whitespace-pre">{`¿De día o `}</p>
        <p className="leading-[100px] whitespace-pre">de noche?</p>
      </div>
      <div className="absolute bg-black h-[1028px] left-[5903px] top-0 w-[2194px]" />
      <div className="absolute contents left-[5903px] top-0">
        <div className="absolute bg-[#1c1c1c] h-[1028px] left-[5903px] top-0 w-[2194px]" />
      </div>
      <div className="absolute inset-[-0.19%_30.24%_0_50.86%]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
      </div>
      <div className="absolute bg-white border-2 border-black border-solid h-[80px] left-[1482px] right-[9617px] rounded-[14px] shadow-[-4px_4px_0px_0px_#38c305,-4px_4px_0px_2.5px_black] top-[422px]" />
      <div className="absolute bg-[#38c305] h-[54px] left-[1500px] rounded-[9.612px] top-[435px] w-[219px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[calc(50%-4194.5px)] not-italic text-[color:#0b0d0a] text-[length:27.5px] text-center top-[calc(50%-52.5px)] whitespace-nowrap">
        <p className="leading-[normal]">Blanco, de día</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[calc(50%-3947px)] not-italic text-[color:#0b0d0a] text-[length:27.5px] text-center top-[calc(50%-53.5px)] whitespace-nowrap">
        <p className="leading-[normal]">NEGRO, DE noche</p>
      </div>
      <div className="absolute h-[556px] left-[3013px] right-[7274px] top-[188px]">
        <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[15.2px] items-start left-0 right-[698px] top-1/2">
          <div className="bg-[black] border-[length:1px] border-[black] border-solid content-stretch flex items-start pb-[10px] pt-[9px] px-[17px] relative rounded-[999px] shrink-0">
            <div className="absolute bg-[#00000000] inset-[-1px] rounded-[999px] shadow-[-3px_3px_0px_0px_white,-3px_3px_0px_2px_black]" />
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:#42c80c] text-[length:14px] whitespace-nowrap">
              <p className="leading-[normal]">✦ CONOCEME ✦</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[1.635px] relative shrink-0 w-full">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[0px] text-white w-full">
              <p className="leading-[104px] mb-0 text-[105.39px] text-black">SOMOS</p>
              <p className="leading-[92px] text-[105.39px] text-[color:#42c80c]">24SIETE</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start max-w-[520px] pb-[0.585px] pt-[7.995px] relative shrink-0 w-[520px]">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] justify-center leading-[0] not-italic relative shrink-0 text-[length:19px] text-black whitespace-nowrap">
              <p className="leading-[30.4px] mb-0">24SIETE no es solamente un alfajor: es ese amigo irremplazable,</p>
              <p className="leading-[30.4px]">un compañero que siempre está cuando lo necesitás.</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start max-w-[520px] pb-[0.585px] relative shrink-0 w-[520px]">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] justify-center leading-[0] not-italic relative shrink-0 text-[#d9d8d6] text-[0px] w-[499px]">
              <p className="text-[19px]">
                <span className="font-[family-name:var(--font-grold-rounded)] leading-[30.4px] text-black">{`De día, de noche, en casa, de gira, con fiaca o entrenando. Vivir en `}</span>
                <span className="font-[family-name:var(--font-grold-rounded)] font-bold leading-[30.4px] text-[#42c80c]">#MODO24SIETE</span>
                <span className="font-[family-name:var(--font-grold-rounded)] leading-[30.4px] text-black">{` es no parar y darle para adelante.`}</span>
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-wrap gap-[14px] h-[56.8px] items-start pt-[16.8px] relative shrink-0 w-full">
            <div className="bg-white border-[length:1px] border-[black] border-solid content-stretch drop-shadow-[-3px_3px_0px_black] flex flex-col items-start px-[19px] py-[11px] relative rounded-[999px] self-stretch shrink-0">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:black] text-[length:15px] whitespace-nowrap">
                <p className="leading-[normal]">✦ AMIGABLE</p>
              </div>
            </div>
            <div className="bg-[#42c80c] border-[length:1px] border-[black] border-solid content-stretch drop-shadow-[-3px_3px_0px_black] flex flex-col items-start px-[19px] py-[11px] relative rounded-[999px] self-stretch shrink-0">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:black] text-[length:15px] whitespace-nowrap">
                <p className="leading-[normal]">✦ ENÉRGICO</p>
              </div>
            </div>
            <div className="bg-white border-[length:1px] border-[black] border-solid content-stretch drop-shadow-[-3px_3px_0px_black] flex flex-col items-start px-[19px] py-[11px] relative rounded-[999px] self-stretch shrink-0">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:black] text-[length:15px] whitespace-nowrap">
                <p className="leading-[normal]">✦ AUDAZ</p>
              </div>
            </div>
            <div className="bg-[#42c80c] border-[length:1px] border-[black] border-solid content-stretch drop-shadow-[-3px_3px_0px_black] flex flex-col items-start px-[19px] py-[11px] relative rounded-[999px] self-stretch shrink-0">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:black] text-[length:15px] whitespace-nowrap">
                <p className="leading-[normal]">✦ COOL</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute h-[556px] left-[3635px] right-[7330px] top-[calc(50%-48px)]">
        <div className="absolute flex h-[274.561px] items-center justify-center left-0 right-[325.97px] top-0" style={{ containerType: "size" }}>
          <div className="-rotate-2 flex-none h-[hypot(2.91549cqw,96.0977cqh)] w-[hypot(97.0845cqw,-3.90228cqh)]">
            <div className="bg-[white] border-[length:2px] border-[black] border-solid relative rounded-[24px] size-full">
              <div className="absolute bg-[#ffffff00] inset-[-2px] rounded-[24px] shadow-[-8px_8px_0px_0px_#42c80c,-8px_8px_0px_2.5px_black]" />
              <div className="absolute content-stretch flex h-[180px] items-end left-[49.24px] top-[22px]">
                <div className="h-[149.981px] max-h-[150.00003051757812px] max-w-[204.530029296875px] relative shrink-0 w-[204.525px]">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMascotaEnElGym} />
                  </div>
                </div>
              </div>
              <div className="absolute content-stretch flex flex-col items-start left-[103px] top-[214.01px]">
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:black] text-[length:20px] whitespace-nowrap">
                  <p className="leading-[normal]">EN EL GYM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[274.546px] items-center justify-center left-[335px] right-[-9.03px] top-0" style={{ containerType: "size" }}>
          <div className="flex-none h-[hypot(-2.91533cqw,96.0975cqh)] rotate-2 w-[hypot(97.0847cqw,3.90249cqh)]">
            <div className="bg-[white] border-[length:2px] border-[black] border-solid relative rounded-[24px] size-full">
              <div className="absolute bg-[#ffffff00] inset-[-2px_-2.01px_-1.99px_-2px] rounded-[24px] shadow-[-8px_8px_0px_0px_#42c80c,-8px_8px_0px_2.5px_black]" />
              <div className="absolute content-stretch flex h-[180px] items-end left-[83.25px] top-[22px]">
                <div className="h-[180px] max-h-[180.00003051757812px] relative shrink-0 w-[136.503px]">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMascotaConElBajon} />
                  </div>
                </div>
              </div>
              <div className="absolute content-stretch flex flex-col items-start left-[87.5px] top-[213.99px]">
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:black] text-[length:20px] whitespace-nowrap">
                  <p className="leading-[normal]">CON EL BAJÓN</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[271.939px] items-center justify-center left-0 right-[328.19px] top-[292px]" style={{ containerType: "size" }}>
          <div className="flex-none h-[hypot(-2.20217cqw,97.0448cqh)] rotate-[1.5deg] w-[hypot(97.7978cqw,2.95518cqh)]">
            <div className="bg-[white] border-[length:2px] border-[black] border-solid relative rounded-[24px] size-full">
              <div className="absolute bg-[#ffffff00] inset-[-2px] rounded-[24px] shadow-[-8px_8px_0px_0px_#42c80c,-8px_8px_0px_2.5px_black]" />
              <div className="absolute content-stretch flex h-[179.992px] items-center left-[22px] right-[22px] top-[22px]">
                <div className="aspect-[258.9987487792969/97.98371124267578] flex-[1_0_0] min-w-px relative">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMascotaConFiaca} />
                  </div>
                </div>
              </div>
              <div className="absolute content-stretch flex flex-col items-start left-[105px] top-[213.99px]">
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:black] text-[length:20px] whitespace-nowrap">
                  <p className="leading-[normal]">CON FIACA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[271.949px] items-center justify-center left-[335px] right-[-6.81px] top-[292px]" style={{ containerType: "size" }}>
          <div className="flex-none h-[hypot(2.20225cqw,97.0449cqh)] rotate-[-1.5deg] w-[hypot(97.7978cqw,-2.95508cqh)]">
            <div className="bg-[white] border-[length:2px] border-[black] border-solid relative rounded-[24px] size-full">
              <div className="absolute bg-[#ffffff00] inset-[-2px] rounded-[24px] shadow-[-8px_8px_0px_0px_#42c80c,-8px_8px_0px_2.5px_black]" />
              <div className="absolute content-stretch flex h-[180.002px] items-end left-[75.29px] top-[22px]">
                <div className="h-[169.988px] max-h-[169.99993896484375px] relative shrink-0 w-[152.422px]">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMascotaTentada} />
                  </div>
                </div>
              </div>
              <div className="absolute content-stretch flex flex-col items-start left-[110px] top-[214px]">
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:black] text-[length:20px] whitespace-nowrap">
                  <p className="leading-[normal]">TENTADO</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[1463px] left-[5903px] top-[-130px] w-[2194px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFondoPuntos1} />
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[6023px] not-italic text-[0px] text-white top-[371px] w-[721px]">
        <p>
          <span className="leading-[98px] text-[#42c80c] text-[135px]">24SIETE</span>
          <span className="leading-[98px] text-[105.39px]">
            <br aria-hidden />
            en la calle
          </span>
        </p>
      </div>
      <div className="absolute gap-x-[24.38709831237793px] gap-y-[24.38709831237793px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(3,minmax(0,1fr))] h-[702px] left-[6851px] right-[3606.32px] top-[114px]">
        <div className="col-1 flex items-center justify-center justify-self-stretch relative row-[1/span_2] self-stretch shrink-0">
          <div className="-rotate-1 flex-none size-full">
            <div className="bg-[black] border-[1.742px] border-[black] border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-[1.742px] relative rounded-[19.161px] shadow-[-6.968px_6.968px_0px_0px_#42c80c,-6.968px_6.968px_0px_2.177px_black] size-full">
              <div className="flex-[1_0_0] min-h-px relative w-full">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLaMascota24SieteBailandoEnLaFiestaDeLanzamiento} />
              </div>
              <div className="absolute bg-[white] border-[0.871px] border-[black] border-solid bottom-[12.19px] content-stretch drop-shadow-[-2.613px_2.613px_0px_black] flex flex-col items-start left-[12.19px] pb-[9.583px] pt-[8.71px] px-[13.935px] rounded-[870.097px]">
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[13.065px] text-[color:black] whitespace-nowrap">
                  <p className="leading-[normal]">✦ Evento Lanzamiento</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-[3/span_2] flex items-center justify-center relative row-1 self-stretch shrink-0 w-[566.36px]">
          <div className="flex-none h-full rotate-1">
            <div className="bg-[black] border-[1.742px] border-[black] border-solid content-stretch flex flex-col h-full items-start justify-center overflow-clip p-[1.742px] relative rounded-[19.161px] shadow-[-6.968px_6.968px_0px_0px_#42c80c,-6.968px_6.968px_0px_2.177px_black] w-[562.645px]">
              <div className="flex-[1_0_0] min-h-px relative w-full">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[173.91%] left-0 max-w-none top-[-36.95%] w-full" src={imgDisplaysDeAlfajores24SieteNegrosYBlancosConLaCiudadDeFondo} />
                </div>
              </div>
              <div className="absolute bg-[white] border-[0.871px] border-[black] border-solid bottom-[12.19px] content-stretch drop-shadow-[-2.613px_2.613px_0px_black] flex flex-col items-start left-[12.19px] px-[11.323px] py-[6.968px] rounded-[870.097px]">
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[11.323px] text-[color:black] whitespace-nowrap">
                  <p className="leading-[normal]">Postales del lanzamiento</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-4 flex items-center justify-center justify-self-stretch relative row-2 self-stretch shrink-0">
          <div className="flex-none rotate-[-1.5deg] size-full">
            <div className="bg-[black] border-[1.742px] border-[black] border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-[1.742px] relative rounded-[19.161px] shadow-[-6.968px_6.968px_0px_0px_#42c80c,-6.968px_6.968px_0px_2.177px_black] size-full">
              <div className="flex-[1_0_0] min-h-px relative w-full">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[169.62%] left-[-0.16%] max-w-none top-[-27.2%] w-full" src={imgInvitadoJugandoAlMemotest24SieteEnUnaPantalla} />
                </div>
              </div>
              <div className="absolute bg-[white] border-[0.871px] border-[black] border-solid bottom-[12.2px] content-stretch drop-shadow-[-2.613px_2.613px_0px_black] flex flex-col items-start left-[12.19px] px-[11.323px] py-[6.968px] rounded-[870.097px]">
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[11.32px] text-[color:black] whitespace-nowrap">
                  <p className="leading-[normal]">comunidad 24siete</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-2 flex items-center justify-center justify-self-stretch relative row-3 self-stretch shrink-0">
          <div className="flex-none rotate-[1.5deg] size-full">
            <div className="bg-[black] border-[1.742px] border-[black] border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-[1.742px] relative rounded-[19.161px] shadow-[-6.968px_6.968px_0px_0px_#42c80c,-6.968px_6.968px_0px_2.177px_black] size-full">
              <div className="flex-[1_0_0] min-h-px relative w-full">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgInvitadaJugandoALaMaquinaDePremios24Siete} />
              </div>
              <div className="absolute bg-[white] border-[0.871px] border-[black] border-solid bottom-[12.19px] content-stretch drop-shadow-[-2.613px_2.613px_0px_black] flex flex-col items-start left-[12.2px] px-[11.323px] py-[6.968px] rounded-[870.097px]">
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[11.323px] text-[color:black] whitespace-nowrap">
                  <p className="leading-[normal]">Mascota</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-[3/span_2] flex items-center justify-center justify-self-stretch relative row-3 self-stretch shrink-0">
          <div className="flex-none rotate-1 size-full">
            <div className="bg-[black] border-[1.742px] border-[black] border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-[1.742px] relative rounded-[19.161px] shadow-[-6.968px_6.968px_0px_0px_#42c80c,-6.968px_6.968px_0px_2.177px_black] size-full">
              <div className="flex-[1_0_0] min-h-px relative w-full">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[174.14%] left-0 max-w-none top-[-22.24%] w-full" src={imgInvitadoProbandoUnAlfajor24SieteDuranteUnaEntrevista} />
                </div>
              </div>
              <div className="absolute bg-[white] border-[0.871px] border-[black] border-solid bottom-[12.19px] content-stretch drop-shadow-[-2.613px_2.613px_0px_black] flex flex-col items-start left-[12.19px] px-[11.323px] py-[6.968px] rounded-[870.097px]">
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[11.323px] text-[color:black] whitespace-nowrap">
                  <p className="leading-[normal]">PRIMER MORDISCO</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-2 flex items-center justify-center justify-self-stretch relative row-[1/span_2] self-stretch shrink-0">
          <div className="-rotate-1 flex-none size-full">
            <div className="bg-[black] border-[1.742px] border-[black] border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-[1.742px] relative rounded-[19.161px] shadow-[-6.968px_6.968px_0px_0px_#42c80c,-6.968px_6.968px_0px_2.177px_black] size-full">
              <div className="flex-[1_0_0] min-h-px relative w-full">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLaMascota24SieteBailandoEnLaFiestaDeLanzamiento1} />
              </div>
              <div className="absolute bg-[white] border-[0.871px] border-[black] border-solid bottom-[12.19px] content-stretch drop-shadow-[-2.613px_2.613px_0px_black] flex flex-col items-start left-[12.19px] pb-[9.583px] pt-[8.71px] px-[13.935px] rounded-[870.097px]">
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[13.065px] text-[color:black] whitespace-nowrap">
                  <p className="leading-[normal]">✦ Gran Día Mc</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-3 flex items-center justify-center relative row-2 self-stretch shrink-0 w-[272.888px]">
          <div className="-rotate-1 flex-none h-full">
            <div className="bg-[black] border-[1.742px] border-[black] border-solid content-stretch flex flex-col h-full items-start justify-center overflow-clip p-[1.742px] relative rounded-[19.161px] shadow-[-6.968px_6.968px_0px_0px_#42c80c,-6.968px_6.968px_0px_2.177px_black] w-[269.129px]">
              <div className="flex-[1_0_0] min-h-px overflow-clip relative w-full">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-full left-[-10.52%] max-w-none top-0 w-[121.04%]" src={imgInvitadoPosandoEnElPhotocallDe24Siete} />
                </div>
                <div className="absolute flex h-[304.649px] items-center justify-center left-[-5.32px] top-[-11.34px] w-[274.195px]">
                  <div className="flex-none rotate-1">
                    <div className="h-[300px] relative w-[269px]">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgScreenshot20261130At21930Pm1} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-[white] border-[0.871px] border-[black] border-solid bottom-[12.19px] content-stretch drop-shadow-[-2.613px_2.613px_0px_black] flex flex-col items-start left-[12.19px] px-[11.323px] py-[6.968px] rounded-[870.097px]">
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[11.323px] text-[color:black] whitespace-nowrap">
                  <p className="leading-[normal]">prensa</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-1 flex items-center justify-center justify-self-stretch relative row-3 self-stretch shrink-0">
          <div className="flex-none rotate-[1.5deg] size-full">
            <div className="bg-[black] border-[1.742px] border-[black] border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-[1.742px] relative rounded-[19.161px] shadow-[-6.968px_6.968px_0px_0px_#42c80c,-6.968px_6.968px_0px_2.177px_black] size-full">
              <div className="flex-[1_0_0] min-h-px relative w-full">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[220.42%] left-[0.91%] max-w-none top-[-16.98%] w-full" src={imgFabrica} />
                </div>
              </div>
              <div className="absolute bg-[white] border-[0.871px] border-[black] border-solid bottom-[12.19px] content-stretch drop-shadow-[-2.613px_2.613px_0px_black] flex flex-col items-start left-[12.19px] px-[11.323px] py-[6.968px] rounded-[870.097px]">
                <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[11.323px] text-[color:black] whitespace-nowrap">
                  <p className="leading-[normal]">fábrica</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[8212px] not-italic text-[92.39px] text-black top-[371px] w-[632.3px]">
        <p className="leading-[81px]">preguntas frecuentes</p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[8802px] right-[1825px] top-[232px]">
        {HOME_FAQS.map((faq, i) => {
          const isOpen = openFaq === i
          return (
            <div key={faq.question} className="bg-[white] border-[length:2px] border-[black] border-solid content-stretch flex flex-col items-start p-[2px] relative rounded-[18px] shrink-0 w-full">
              <div className="absolute bg-[#ffffff00] inset-[-2px] rounded-[18px] shadow-[-8px_8px_0px_0px_#42c80c,-8px_8px_0px_2.5px_black]" />
              <button
                type="button"
                onClick={() => faq.answer && setOpenFaq(isOpen ? null : i)}
                aria-expanded={faq.answer ? isOpen : undefined}
                className={`content-stretch flex items-center justify-between px-[24px] py-[22px] relative shrink-0 w-full text-left ${faq.answer ? "cursor-pointer" : "cursor-default"} ${isOpen ? "mb-[-1px]" : ""}`}
              >
                <span className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[color:black] text-[length:21px] whitespace-nowrap">
                  <span className="leading-[normal]">{faq.question}</span>
                </span>
                <span className={`${isOpen ? "bg-[#42c80c]" : "bg-[white]"} border-[length:1px] border-[black] border-solid content-stretch drop-shadow-[-3px_3px_0px_black] flex h-[40px] items-center justify-center px-[15.42px] py-px relative rounded-[999px] shrink-0`}>
                  <span className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[color:black] text-[length:22px] text-center whitespace-nowrap">
                    <span className="leading-[normal]">{isOpen ? "−" : "+"}</span>
                  </span>
                </span>
              </button>
              {isOpen && (
                <div className="content-stretch flex flex-col items-start pb-[24.59px] px-[24px] relative shrink-0 w-full">
                  <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] justify-center leading-[0] not-italic relative shrink-0 text-[color:#1e252c] text-[length:16px] w-full">
                    <p className="leading-[25.6px]">{faq.answer}</p>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
      <div className="absolute bg-[#42c80c] border-[3.247px] border-[black] border-solid h-[638.566px] left-[4476px] overflow-clip right-[5803px] rounded-[34.634px] shadow-[-10.823px_10.823px_0px_0px_white,-10.823px_10.823px_0px_2.706px_black] top-[142.72px]">
        <div className="absolute inset-[calc(0%-3.25px)_calc(0%-3.25px)_calc(-0.17%-3.26px)_calc(0%-3.25px)]">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
        </div>
        <div className="absolute h-[1094px] left-[-191.25px] top-[-402.96px] w-[1640px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFondoPuntosVerdes1} />
        </div>
        <div className="-translate-y-1/2 absolute h-[491.75px] left-[59.53px] right-[593.11px] top-1/2">
          <div className="absolute bg-[black] border-[1.082px] border-[black] border-solid content-stretch drop-shadow-[-3.247px_3.247px_0px_black] flex items-start left-0 pb-[10.823px] pt-[9.741px] px-[18.399px] rounded-[1081.232px] top-[-17px]">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[15.152px] text-[color:#42c80c] whitespace-nowrap">
              <p className="leading-[normal]">✦ PARA COMERCIOS ✦</p>
            </div>
          </div>
          <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[24.56px]">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[114.065px] text-[color:black] w-full">
              <p className="leading-[103.902px] mb-0 text-white">DISTRIBUÍ</p>
              <p className="leading-[103.902px]">24SIETE</p>
            </div>
          </div>
          <div className="absolute content-stretch flex flex-col items-start left-0 max-w-[519.510986328125px] pb-[0.812px] top-[235.56px] w-[519.511px]">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[20.564px] text-[color:black] whitespace-nowrap">
              <p className="leading-[30.846px] mb-0">Kioscos, distribuidoras y mayoristas: el equipo comercial te</p>
              <p className="leading-[30.846px]">arma una propuesta según tu zona y volumen.</p>
            </div>
          </div>
          <div className="absolute content-stretch flex flex-col gap-[10.823px] items-start left-0 pt-[7.252px] right-0 top-[301.38px]">
            <div className="content-stretch flex flex-col items-start pb-[1.082px] pt-[2.165px] relative shrink-0 w-full">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[18.399px] text-[color:black] w-full">
                <p className="leading-[normal]">✦ Precio por zona, según el costo de envío</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pb-[1.082px] pt-[2.165px] relative shrink-0 w-full">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[18.399px] text-[color:black] w-full">
                <p className="leading-[normal]">✦ Displays x12 listos para el mostrador</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col h-[30.305px] items-start pb-[1.082px] pt-[2.165px] relative shrink-0 w-full" />
          </div>
          <div className="absolute flex items-center justify-center left-[185.11px] size-[516.895px] top-[208.75px]">
            <div className="-scale-y-100 flex-none rotate-[-177.25deg]">
              <div className="relative size-[493.735px]">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img24Siete00651} />
              </div>
            </div>
          </div>
        </div>
        <form onSubmit={submitDistribuir} className="absolute bg-[white] border-[2.165px] border-[black] border-solid h-[495.7px] left-[679.69px] rounded-[25.976px] top-[68.19px] w-[582.285px]">
          <div className="absolute bg-[#ffffff00] inset-[-2.17px_-2.16px_-2.16px_-2.17px] rounded-[25.976px] shadow-[-8.659px_8.659px_0px_0px_#42c80c,-8.659px_8.659px_0px_2.706px_black]" />
          <div className="absolute content-stretch flex flex-col items-start left-[32.47px] right-[32.47px] top-[32.47px]">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[28.14px] text-[color:black] w-full">
              <p className="leading-[normal]">QUIERO DISTRIBUIR</p>
            </div>
          </div>
          <div className="absolute content-stretch flex flex-col gap-[7.576px] items-start left-[32.47px] right-[32.47px] top-[81.17px]">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[15.152px] text-[color:black] whitespace-nowrap">
              <p className="leading-[normal]">Nombre y apellido</p>
            </div>
            <input name="nombre" aria-label="Nombre y apellido" type="text" autoComplete="name" required className="bg-[white] border-[2.165px] border-[black] border-solid h-[58.445px] relative rounded-[12.988px] shrink-0 w-full px-[16px] text-[18px] font-[family-name:var(--font-grold-rounded)] text-black outline-none focus:border-[#42c80c]" />
          </div>
          <div className="absolute content-stretch flex flex-col gap-[7.576px] items-start left-[32.47px] right-[32.47px] top-[183.99px]">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[15.152px] text-[color:black] whitespace-nowrap">
              <p className="leading-[normal]">Comercio</p>
            </div>
            <input name="comercio" aria-label="Comercio" type="text" autoComplete="organization" required className="bg-[white] border-[2.165px] border-[black] border-solid h-[58.445px] relative rounded-[12.988px] shrink-0 w-full px-[16px] text-[18px] font-[family-name:var(--font-grold-rounded)] text-black outline-none focus:border-[#42c80c]" />
          </div>
          <div className="absolute content-stretch flex flex-wrap gap-[12.987775802612305px_12.988px] h-[87.667px] items-start left-[32.47px] right-[32.47px] top-[286.81px]">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[7.576px] items-start min-w-px relative self-stretch">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[15.152px] text-[color:black] whitespace-nowrap">
                <p className="leading-[normal]">Localidad</p>
              </div>
              <input name="localidad" aria-label="Localidad" type="text" autoComplete="address-level2" required className="bg-[white] border-[2.165px] border-[black] border-solid h-[58.445px] relative rounded-[12.988px] shrink-0 w-full px-[16px] text-[18px] font-[family-name:var(--font-grold-rounded)] text-black outline-none focus:border-[#42c80c]" />
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[7.576px] items-start min-w-px relative self-stretch">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[15.152px] text-[color:black] whitespace-nowrap">
                <p className="leading-[normal]">WhatsApp</p>
              </div>
              <input name="whatsapp" aria-label="WhatsApp" type="tel" autoComplete="tel" required className="bg-[white] border-[2.165px] border-[black] border-solid h-[58.445px] relative rounded-[12.988px] shrink-0 w-full px-[16px] text-[18px] font-[family-name:var(--font-grold-rounded)] text-black outline-none focus:border-[#42c80c]" />
            </div>
          </div>
          <div className="absolute content-stretch flex flex-col h-[69.268px] items-start left-[32.47px] pt-[6.494px] top-[389.63px]">
            <button type="submit" className="cursor-pointer bg-[black] border-[2.165px] border-[black] border-solid content-stretch flex flex-col h-[62.774px] items-center justify-center pb-[17.858px] pt-[16.776px] px-[170.281px] relative rounded-[15.152px] shrink-0">
              <div className="absolute bg-[#ffffff00] h-[62.774px] left-[-2.17px] right-[-2.25px] rounded-[15.152px] shadow-[-4.329px_4.329px_0px_0px_#42c80c,-4.329px_4.329px_0px_2.706px_black] top-[-2.17px]" />
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[19.482px] text-[color:white] text-center whitespace-nowrap">
                <p className="leading-[normal]">✦ CONTACTANOS ✦</p>
              </div>
            </button>
          </div>
        </form>
      </div>
      <Link href="/donde-estamos" aria-label="Lo quiero ya" className="absolute bg-white border-3 border-black border-solid inset-[517px_5170px_451px_6023px] rounded-[14px] shadow-[-4px_4px_0px_0px_#38c305,-4px_4px_0px_2.5px_#231f20]" />
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute pointer-events-none flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[calc(50%+424.17px)] not-italic text-[28.751px] text-black text-center top-[calc(50%+31.38px)] tracking-[1.4376px] uppercase w-[230.58px]">
        <p className="leading-[40.251px]">lo quiero ya</p>
      </div>
      <div className="absolute pointer-events-none h-[53.68px] left-[6077px] top-[520px] w-[47.477px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAssetsEstrellas021} />
      </div>
      <div className="absolute pointer-events-none h-[53.68px] left-[6334.52px] top-[520px] w-[47.477px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAssetsEstrellas021} />
      </div>
      <div className="absolute h-[1028px] left-[9871px] top-0 w-[1736px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMaskGroup} />
      </div>
      <div className="absolute h-[1308px] left-[9873px] top-[-155px] w-[1744px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg37391} />
      </div>
      <div className="absolute border-[length:2px] border-[#231f20] border-solid inset-[137px_147px_156.05px_10030px] overflow-clip rounded-[28px] shadow-[-10px_10px_0px_0px_white,-10px_10px_0px_2.5px_#231f20]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1430 734.95' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(64.35 0 0 22.049 715 0)'><stop stop-color='rgba(255,206,24,0.08)' offset='0'/><stop stop-color='rgba(255,206,24,0)' offset='0.7'/></radialGradient></defs></svg>\"), linear-gradient(90deg, rgb(0, 0, 0) 0%, rgb(0, 0, 0) 100%)" }}>
        <div className="absolute content-stretch flex flex-col items-start justify-center left-[48px] overflow-clip right-[48px] rounded-[20px] top-[76px]">
          <div className="h-[586.95px] relative shrink-0 w-full">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-1/2 top-[calc(50%-259.48px)]">
              <div className="content-center flex flex-wrap gap-[14px_11.1px] items-center justify-center relative shrink-0">
                <div className="content-stretch flex flex-col h-[70.332px] items-center justify-center pl-[0.561px] relative shrink-0 w-[70.893px]" />
                <div className="relative shrink-0 size-[71.466px]" />
              </div>
            </div>
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%-0.64px)] top-[calc(50%-141.29px)]">
              <div className="content-stretch flex flex-col gap-[16.99px] items-center pb-[0.01px] pt-[9px] relative shrink-0 w-full">
                <div className="content-stretch flex flex-col gap-[6.18px] items-center relative shrink-0">
                  <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic opacity-[0.85] relative shrink-0 text-[12.3px] text-center text-white tracking-[1.56px] uppercase whitespace-nowrap">
                    <p className="leading-[18.2px]">{`Consultas `}</p>
                  </div>
                  <div className="content-stretch flex flex-col items-center relative shrink-0">
                    <a className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[#38d430] text-[21.2px] text-center tracking-[0.96px] uppercase whitespace-nowrap" href={`mailto:${MAIL_INFO}`}>
                      <p className="cursor-pointer">
                        <span className="leading-[30px]">info</span>
                        <span className="leading-[30px] underline">@24sietealfajor.com</span>
                        <span className="leading-[30px]">.ar</span>
                      </p>
                    </a>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[6.19px] items-center relative shrink-0">
                  <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic opacity-[0.85] relative shrink-0 text-[12.1px] text-center text-white tracking-[1.56px] uppercase whitespace-nowrap">
                    <p className="leading-[18.2px]">colaboraciones</p>
                  </div>
                  <div className="content-stretch flex flex-col items-center min-w-[307.6600036621094px] relative shrink-0">
                    <a className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[#38d430] text-[21.2px] text-center text-shadow-[2px_2px_0px_#1f1618] tracking-[0.96px] uppercase whitespace-nowrap" href={`mailto:${MAIL_COMERCIAL}`}>
                      <p className="cursor-pointer">
                        <span className="leading-[30px]">COMERCIAL</span>
                        <span className="leading-[30px] underline">
                          @24SIETEALFAJOR.com
                        </span>
                        <span className="leading-[30px]">.AR</span>
                      </p>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-1/2 top-[calc(50%+245.08px)]">
              <div className="h-[34px] relative shrink-0 w-[166.34px]">
              </div>
            </div>
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%+7px)] top-[calc(50%+286.52px)] w-[292px]">
              <div className="content-start flex flex-wrap gap-[4px_16px] items-start justify-center relative shrink-0">
                <div className="content-stretch flex flex-col h-[16px] items-start opacity-[0.8] relative shrink-0">
                  <span className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[length:11px] text-white tracking-[0.88px] uppercase whitespace-nowrap">
                    <p className="cursor-pointer leading-[15.4px]">Envíos</p>
                  </span>
                </div>
                <div className="content-stretch flex flex-col h-[16px] items-start opacity-[0.8] relative shrink-0">
                  <Link className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[length:11px] text-white tracking-[0.88px] uppercase whitespace-nowrap" href="/privacidad">
                    <p className="cursor-pointer font-[family-name:var(--font-cubano)] leading-[15.4px]">
                      Privacidad
                    </p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col h-[16px] items-start opacity-[0.8] relative shrink-0">
                  <span className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[length:11px] text-white tracking-[0.88px] uppercase whitespace-nowrap">
                    <p className="cursor-pointer font-[family-name:var(--font-cubano)] leading-[15.4px]">
                      Términos y condiciones
                    </p>
                  </span>
                </div>
                <div className="content-stretch flex flex-col h-[16px] items-start opacity-[0.8] relative shrink-0 w-[71px]" />
              </div>
            </div>
            <div className="absolute left-[500px] size-[318px] top-[224px]">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLogo25} />
            </div>
            <div className="absolute left-[588.26px] size-[71.466px] top-[-1.74px]">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[71.466px] top-1/2">
                <div className="-rotate-3 flex-none">
                  <a className="bg-white border-[#231f20] border-[length:2px] border-solid content-stretch cursor-pointer flex items-center justify-center relative rounded-[20px] size-[68px]" href={`mailto:${MAIL_INFO}`} aria-label="Escribinos por mail">
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#ffffff00] h-[68.003px] left-1/2 rounded-[20px] shadow-[-4px_4px_0px_0px_#38d430,-4px_4px_0px_2.5px_black] top-1/2 w-[67.993px]" />
                    <div className="max-w-[68.00003051757812px] relative shrink-0 size-[36px]">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent1} />
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div className="absolute left-[670.83px] size-[70.332px] top-[-1.17px]">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[70.332px] top-1/2">
                <div className="flex-none rotate-2">
                  <a className="bg-white border-[#231f20] border-[length:2px] border-solid content-stretch cursor-pointer flex items-center justify-center relative rounded-[20px] size-[68px]" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Seguinos en Instagram">
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#ffffff00] h-[68.002px] left-1/2 rounded-[20px] shadow-[-4px_4px_0px_0px_#38d430,-4px_4px_0px_2.5px_#231f20] top-1/2 w-[68.001px]" />
                    <div className="max-w-[68.00001525878906px] relative shrink-0 size-[36.002px]">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent2} />
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[calc(15.63%-1.37px)_calc(91.08%+1.64px)_calc(78.37%+1.13px)_calc(5.84%-1.77px)] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[hypot(-21.1325cqw,78.8675cqh)] rotate-15 w-[hypot(78.8675cqw,21.1325cqh)]">
            <div className="content-stretch flex items-start relative size-full">
              <div className="flex-[1_0_0] h-full min-w-px relative">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent3} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[calc(19.6%-1.22px)_calc(5.59%-1.78px)_calc(74.92%+1px)_calc(91.59%+1.66px)] items-center justify-center" style={{ containerType: "size" }}>
          <div className="-rotate-18 flex-none h-[hypot(24.5237cqw,75.4763cqh)] w-[hypot(75.4763cqw,-24.5237cqh)]">
            <div className="content-stretch flex items-start relative size-full">
              <div className="flex-[1_0_0] h-full min-w-px relative">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent4} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[calc(77.55%+1.1px)_calc(88.77%+1.55px)_calc(18.04%-1.28px)_calc(8.96%-1.64px)] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[hypot(-14.9896cqw,85.0104cqh)] rotate-10 w-[hypot(85.0104cqw,14.9896cqh)]">
            <div className="content-stretch flex items-start relative size-full">
              <div className="flex-[1_0_0] h-full min-w-px relative">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent5} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[calc(79.57%+1.18px)_calc(9.87%-1.61px)_calc(15.82%-1.37px)_calc(87.76%+1.51px)] items-center justify-center" style={{ containerType: "size" }}>
          <div className="-rotate-8 flex-none h-[hypot(12.3223cqw,87.6777cqh)] w-[hypot(87.6777cqw,-12.3223cqh)]">
            <div className="content-stretch flex items-start relative size-full">
              <div className="flex-[1_0_0] h-full min-w-px relative">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent6} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute contents left-[-1030px] top-[-201px]">
          <div className="absolute h-[1140px] left-[-1028px] top-[-199px] w-[1462px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgManualDeUsoMascota24Siete12} />
          </div>
        </div>
        <div className="absolute contents left-[1049px] top-[-201px]">
          <div className="absolute h-[1140px] left-[1051px] top-[-199px] w-[1462px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgManualDeUsoMascota24Siete12} />
          </div>
        </div>
      </div>
      <div className="absolute contents left-[486px] top-[165px]">
        <div className="absolute h-[37.718px] left-[636.96px] top-[747.98px] w-[495.722px]">
          <div className="absolute inset-[-50.9%_-3.87%]">
            <img alt="" className="block max-w-none size-full" src={imgEllipse1} />
          </div>
        </div>
        <div className="absolute flex h-[753.342px] items-center justify-center left-[486px] top-[165px] w-[560.573px]">
          <div className="flex-none rotate-[-9.09deg]">
            <div className="h-[689.765px] relative w-[457.377px]">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBlancoSinCaja1} />
            </div>
          </div>
        </div>
        <div className="absolute flex h-[671.329px] items-center justify-center left-[747.49px] top-[217.3px] w-[458.512px]">
          <div className="flex-none rotate-[6.02deg]">
            <div className="h-[633.458px] relative w-[394.213px]">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgNegroSinCaja1} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[3136px] top-[-272px]">
        <div className="absolute flex h-[585.535px] items-center justify-center left-[4044px] top-[-246px] w-[438.361px]">
          <div className="flex-none rotate-[-13.31deg]">
            <div className="h-[524.487px] relative w-[326.396px]">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgNegroSinCaja1} />
            </div>
          </div>
        </div>
        <div className="absolute flex h-[718.936px] items-center justify-center left-[3136px] top-[-272px] w-[627.873px]">
          <div className="flex-none rotate-[26.54deg]">
            <div className="h-[603.685px] relative w-[400.295px]">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBlancoSinCaja1} />
            </div>
          </div>
        </div>
        <div className="absolute flex h-[719.354px] items-center justify-center left-[3884px] top-[658px] w-[629.611px]">
          <div className="flex-none rotate-[26.82deg]">
            <div className="h-[603.685px] relative w-[400.295px]">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBlancoSinCaja1} />
            </div>
          </div>
        </div>
        <div className="absolute flex h-[585.535px] items-center justify-center left-[3386px] top-[677px] w-[438.361px]">
          <div className="flex-none rotate-[-13.31deg]">
            <div className="h-[524.487px] relative w-[326.396px]">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgNegroSinCaja1} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[558.01px] top-[0.2px]">
        <div className="absolute flex h-[149.715px] items-center justify-center left-[563.28px] right-[10563px] top-[0.2px]" style={{ containerType: "size" }}>
          <div className="flex-none h-[hypot(-2.48666cqw,49.9481cqh)] rotate-[9.08deg] w-[hypot(97.5133cqw,50.0519cqh)]">
            <div className="relative size-full">
              <div className="absolute inset-[0_16%] opacity-[1]">
                <div className="absolute inset-[-2.24%_-0.53%]">
                  <img alt="" className="block max-w-none size-full" src={imgVector2} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[79.18px_10601.45px_714.31px_558.01px] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[hypot(-5.76716cqw,72.8187cqh)] rotate-[8.59deg] w-[hypot(94.2328cqw,27.1813cqh)]">
            <div className="bg-[#0b0d0a] relative rounded-[31.921px] shadow-[-11.455px_11.455px_0px_0px_white,-11.455px_11.455px_0px_7.637px_#231f20] size-full" />
          </div>
        </div>
        <div className="-translate-y-1/2 absolute flex h-[152.525px] items-center justify-center left-[607.47px] top-[calc(50%-321.15px)] w-[346.695px]">
          <div className="flex-none rotate-[8.35deg]">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative text-[#38c305] text-[51.654px] tracking-[2.2532px] uppercase whitespace-nowrap">
              <p className="leading-[52.155px] mb-0 whitespace-pre">{`LLEGAMOS A `}</p>
              <p className="leading-[52.155px] whitespace-pre">TODO EL PAÍS</p>
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center left-[799.91px] size-[23.571px] top-[25.74px]">
          <div className="flex-none rotate-[7.55deg]">
            <div className="border-[1.909px] border-[#231f20] border-solid relative rounded-[10.497px] shadow-[-2.863px_2.863px_0px_0px_#00000066] size-[20.994px]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 20.994 20.994' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(2.0054 0 0 2.0054 7.3478 6.2982)'><stop stop-color='rgba(255,246,216,1)' offset='0'/><stop stop-color='rgba(255,246,216,1)' offset='0.16'/><stop stop-color='rgba(254,222,151,1)' offset='0.19'/><stop stop-color='rgba(254,210,119,1)' offset='0.205'/><stop stop-color='rgba(253,198,86,1)' offset='0.22'/><stop stop-color='rgba(253,198,86,1)' offset='0.58'/><stop stop-color='rgba(219,160,53,1)' offset='0.79'/><stop stop-color='rgba(202,141,37,1)' offset='0.895'/><stop stop-color='rgba(185,122,20,1)' offset='1'/></radialGradient></defs></svg>\")" }} />
          </div>
        </div>
      </div>
      <div className="absolute left-[2248px] size-[639px] top-[2px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLogoFondoBlanco1} />
      </div>
      <div className="absolute flex items-center justify-center left-[1993.29px] size-[678.419px] top-[228.29px]">
        <div className="flex-none rotate-[-3.05deg]">
          <div className="relative size-[645px]">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img24Siete00521} />
          </div>
        </div>
      </div>
      <div className="absolute contents left-[8107px] top-[423px]">
        <div className="absolute h-[96.62px] left-[8559px] top-[517px] w-[182.557px]">
          <div className="absolute inset-[-0.78%_-0.41%]">
            <img alt="" className="block max-w-none size-full" src={imgVector33} />
          </div>
        </div>
        <div className="absolute h-[96.62px] left-[8566.94px] top-[511px] w-[182.557px]">
          <div className="absolute inset-[-0.78%_-0.41%]">
            <img alt="" className="block max-w-none size-full" src={imgVector32} />
          </div>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute pointer-events-none flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[calc(50%+2859.79px)] not-italic text-[28.751px] text-black text-center top-[calc(50%+39px)] tracking-[1.4376px] uppercase w-[230.58px]">
          <p className="leading-[27px]">yo te las respondo</p>
        </div>
        <div className="absolute left-[8107px] size-[644px] top-[423px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPersonajeAyuda1} />
        </div>
      </div>
    </div>
      </div>
    </div>
  )
}

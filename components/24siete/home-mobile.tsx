"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useMusic } from "./music-provider"
import { INSTAGRAM_URL } from "./social-links"
import { ALFAJOR_TEXT, HOME_FAQS, MAIL_COMERCIAL, MAIL_INFO, type Alfajor } from "./home-data"
import { FlipCard, useDistribuirForm } from "./home-fx"

const imgImage12 = "/assets/home/image-1-2.webp";
const img24Siete = "/assets/home/2-4-siete.webp";
const imgAssetsEstrellas023 = "/assets/home/assets-estrellas-0-2-1.webp";
const imgImage = "/assets/home/image.webp";
const imgFlowBlancoAlta4 = "/assets/home/flow-blanco-alta-4.webp";
const imgMascotaEnElGym = "/assets/home/mascota-en-el-gym.webp";
const imgMascotaConElBajon = "/assets/home/mascota-con-el-bajon.webp";
const imgMascotaConFiaca = "/assets/home/mascota-con-fiaca.webp";
const imgMascotaTentada = "/assets/home/mascota-tentada.webp";
const imgInvitadoProbandoUnAlfajor24SieteDuranteUnaEntrevista = "/assets/home/invitado-probando-un-alfajor-2-4-siete-durante-una-entrevista.webp";
const imgInvitadoPosandoEnElPhotocallDe24Siete = "/assets/home/invitado-posando-en-el-photocall-de-2-4-siete.webp";
const imgInvitadaPosandoEnElPhotocallDe24Siete = "/assets/home/invitada-posando-en-el-photocall-de-2-4-siete.webp";
const imgInvitadaJugandoALaMaquinaDePremios24Siete = "/assets/home/invitada-jugando-a-la-maquina-de-premios-2-4-siete-2.webp";
const imgLaMascota24SieteBailandoEnLaFiestaDeLanzamiento = "/assets/home/la-mascota-2-4-siete-bailando-en-la-fiesta-de-lanzamiento.webp";
const imgInvitadoJugandoAlMemotest24SieteEnUnaPantalla = "/assets/home/invitado-jugando-al-memotest-2-4-siete-en-una-pantalla-2.webp";
const imgDisplaysDeAlfajores24SieteNegrosYBlancosConLaCiudadDeFondo = "/assets/home/displays-de-alfajores-2-4-siete-negros-y-blancos-con-la-ciudad-de-fondo.webp";
const imgPersonajeAyuda2 = "/assets/home/personaje-ayuda-1.webp";
const imgLogo24Siete = "/assets/home/logo-2-4-siete.webp";
const imgVector = "/assets/home/vector-3.svg";
const imgVector1 = "/assets/home/vector-1-2.svg";
const imgMaskGroup = "/assets/home/mask-group-2.svg";
const imgVector2 = "/assets/home/vector-2-2.svg";
const imgMaskGroup1 = "/assets/home/mask-group-1.svg";
const imgVector3 = "/assets/home/vector-3-4.svg";
const imgVector4 = "/assets/home/vector-4.svg";
const imgComponent1 = "/assets/home/component-1-2.svg";
const imgComponent2 = "/assets/home/component-2-2.svg";
const imgComponent3 = "/assets/home/component-3-2.svg";
const imgComponent4 = "/assets/home/component-4-2.svg";
const imgComponent5 = "/assets/home/component-5-2.svg";
const imgComponent6 = "/assets/home/component-6-2.svg";
// trama de puntos del footer: en el Figma mobile son ~2800 vectores sueltos;
// es el mismo dibujo que el desktop exporta como un solo SVG
const imgNegroSinCaja = "/assets/home/negro-sin-caja-1.webp";
const imgPersonajeSeguimos = "/assets/home/personaje-seguimos-1.webp";
const imgDotsPattern = "/assets/home/manual-de-uso-mascota-2-4-siete-1-2.svg";

// ─────────────────────────────────────────────────
//  24SIETE — Home mobile (Figma "iPhone 17 - 9")
//  Stage fijo de 402 × 4152 (las medidas del frame), escalado al
//  ancho de la pantalla; la página scrollea hacia abajo normalmente.
//  Las posiciones son las del diseño: no tocar sin mirar el Figma.
// ─────────────────────────────────────────────────

const STAGE_WIDTH = 402
const STAGE_HEIGHT = 4152

export default function HomeMobile() {
  const [scale, setScale] = useState(1)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const { isPlaying, toggle } = useMusic()
  const [alfajor, setAlfajor] = useState<Alfajor>("blanco")
  const night = alfajor === "negro"
  const form = useDistribuirForm()

  useEffect(() => {
    const update = () => setScale(document.documentElement.clientWidth / STAGE_WIDTH)
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  return (
    <div style={{ position: "relative", width: "100%", height: STAGE_HEIGHT * scale, overflow: "hidden" }}>
    <div
      className="bg-white absolute left-0 top-0 overflow-hidden"
      style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, transform: `scale(${scale})`, transformOrigin: "top left" }}
    >
      <div className="absolute h-[314px] left-0 top-[-1px] w-[404px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[93.27%] left-[-32.78%] max-w-none top-0 w-[132.53%]" src={imgImage12} />
        </div>
      </div>
      <div className="absolute bg-[#4fd417] h-[247px] left-0 top-[166px] w-[402px]" />
      <div className={`absolute bg-[#0b0d0a] h-[562px] left-0 top-[413px] w-[402px] transition-opacity duration-700 ${night ? "opacity-100" : "opacity-0"}`} />
      <button
        type="button"
        onClick={toggle}
        aria-label={isPlaying ? "Pausar la música" : "Activar la música"}
        aria-pressed={isPlaying}
        className="absolute contents left-[68.82px] top-[42.88px] cursor-pointer"
      >
        <span className="absolute bg-[black] h-[24.947px] left-[68.82px] right-[216px] rounded-[5.292px] shadow-[-3.024px_3.024px_0px_0px_white,-3.024px_3.024px_0px_1.89px_black] top-[42.88px]" />
        <span className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[95.28px] not-italic text-[8.588px] text-[color:#ededea] top-[calc(50%-2020.29px)] tracking-[0.6073px] uppercase whitespace-nowrap">
          <span className="leading-[8.588px]">activa LA MÚSICA</span>
        </span>
      </button>
      <Link href="/" aria-label="24SIETE — ir al inicio" className="absolute left-[28px] size-[56.699px] top-[27px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="24SIETE" className="absolute left-0 max-w-none size-full top-0" src={img24Siete} />
        </div>
      </Link>
      <div className="absolute flex inset-[110px_255.42px_4016.96px_34.9px] items-center justify-center" style={{ containerType: "size" }}>
        <div className="flex-none h-[hypot(1.10698cqw,67.9687cqh)] rotate-[-4.15deg] w-[hypot(98.893cqw,-32.0313cqh)]">
          <div className="bg-[#0b0d0a] relative rounded-[4.754px] shadow-[-1.706px_1.706px_0px_0px_white,-1.706px_1.706px_0px_1.137px_#231f20] size-full" />
        </div>
      </div>
      <div className="-translate-y-1/2 absolute flex h-[15.65px] items-center justify-center left-[40.53px] top-[calc(50%-1953.77px)] w-[100.319px]">
        <div className="flex-none rotate-[-4.4deg]">
          <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative text-[#38c305] text-[7.693px] tracking-[0.3356px] uppercase whitespace-nowrap">
            <p className="leading-[7.693px]">¡bUENAS!¿PICÓ EL BAJÓN?</p>
          </div>
        </div>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] h-[167.9px] justify-center leading-[0] left-[33px] not-italic text-[0px] text-white top-[221.02px] tracking-[-0.3932px] uppercase w-[230px] whitespace-pre-wrap">
        <p className="mb-0 text-[49.067px] text-black">
          <span className="leading-[30.67px]">cuando</span>
          <span className="leading-[42.467px]">{` `}</span>
        </p>
        <p className="leading-[45.612px] mb-0 text-[49.067px] text-black">{`te pinte `}</p>
        <p className="leading-[59.374px] text-[69.205px]">estoy</p>
      </div>
      <Link href="/donde-estamos" aria-label="Lo quiero ya" className="absolute bg-white border-[1.426px] border-black border-solid inset-[352.47px_168.37px_3771px_36.8px] rounded-[6.656px] shadow-[-1.902px_1.902px_0px_0px_#38c305,-1.902px_1.902px_0px_1.189px_#231f20]" />
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute pointer-events-none flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[calc(50%-66.89px)] not-italic text-[13.669px] text-black text-center top-[calc(50%-1709.78px)] tracking-[0.6835px] uppercase w-[109.627px]">
        <p className="leading-[19.137px]">lo quiero ya</p>
      </div>
      <div className="absolute pointer-events-none h-[25.522px] left-[62.48px] top-[353.9px] w-[22.573px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAssetsEstrellas023} />
      </div>
      <div className="absolute pointer-events-none h-[25.522px] left-[184.91px] top-[353.9px] w-[22.573px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAssetsEstrellas023} />
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-grold-rounded)] h-[50.728px] justify-center leading-[0] left-[34.9px] not-italic text-[13.991px] text-black top-[323.95px] uppercase w-[206.341px] whitespace-pre-wrap">
        <p className="leading-[17.673px] mb-0">{`70 g, súper dulce de leche. `}</p>
        <p className="leading-[17.673px]">{`desliza y pasá el día conmigo. `}</p>
      </div>
      <div className="absolute h-[168.802px] left-[212px] top-[140px] w-[174px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[92.36%] left-0 max-w-none top-[0.04%] w-full" src={imgImage} />
        </div>
      </div>
      <div className={`-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[25px] not-italic text-[49.07px] top-[491px] whitespace-nowrap transition-colors duration-700 ${night ? "text-white" : "text-[color:#0b0d0a]"}`}>
        <p className="leading-[54px] mb-0 whitespace-pre">{`¿De día o `}</p>
        <p className="leading-[54px] whitespace-pre">de noche?</p>
      </div>
      <div className={`-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-grold-rounded)] h-[43.789px] justify-center leading-[0] left-[28px] not-italic text-[16.52px] top-[643.89px] w-[243.649px] transition-colors duration-700 ${night ? "text-white" : "text-black"}`} aria-live="polite">
        <p className="leading-[20.211px]">{ALFAJOR_TEXT[alfajor]}</p>
      </div>
      {/* selector de alfajor: blanco (de día) / negro (de noche) */}
      <div role="radiogroup" aria-label="Elegí tu alfajor" className="absolute bg-white border-[1.123px] border-black border-solid h-[44.912px] left-[30.81px] w-[285.19px] rounded-[7.86px] shadow-[-2.246px_2.246px_0px_0px_#38c305,-2.246px_2.246px_0px_1.404px_black] top-[561px]">
        <span
          aria-hidden="true"
          className="absolute bg-[#38c305] h-[30.316px] rounded-[5.396px] top-[6.17px] w-[122.947px] transition-[left] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]"
          style={{ left: night ? 151 : 8.98 }}
        />
        {(["blanco", "negro"] as const).map((a, i) => (
          <button
            key={a}
            type="button"
            role="radio"
            aria-checked={alfajor === a}
            onClick={() => setAlfajor(a)}
            className="absolute top-[6.17px] h-[30.316px] w-[122.947px] cursor-pointer rounded-[5.396px] font-[family-name:var(--font-cubano)] text-[15.439px] leading-[normal] text-[#0b0d0a] uppercase whitespace-nowrap transition-transform duration-150 active:scale-95"
            style={{ left: i === 0 ? 8.98 : 151 }}
          >
            {a === "blanco" ? "Alfajor blanco" : "Alfajor negro"}
          </button>
        ))}
      </div>
      <div className="absolute flex h-[293.309px] items-center justify-center left-[17px] top-[654.37px] w-[244.261px]">
        <div className="flex-none rotate-[-5.88deg]">
          <div className="h-[272.449px] relative w-[217.475px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className={`absolute h-[100.01%] left-[-14.94%] max-w-none top-0 w-[126.87%] transition-opacity duration-700 ${night ? "opacity-0" : "opacity-100"}`} src={imgFlowBlancoAlta4} />
              <img alt="" className={`absolute inset-0 size-full object-contain scale-[1.3] transition-opacity duration-700 ${night ? "opacity-100" : "opacity-0"}`} src={imgNegroSinCaja} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[327.958px] items-center justify-center left-[103.39px] top-[652px] w-[293.609px]">
        <div className="flex-none rotate-[18.78deg]">
          <div className="h-[272.449px] relative w-[217.475px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className={`absolute h-[100.01%] left-[-14.94%] max-w-none top-0 w-[126.87%] transition-opacity duration-700 ${night ? "opacity-0" : "opacity-100"}`} src={imgFlowBlancoAlta4} />
              <img alt="" className={`absolute inset-0 size-full object-contain scale-[1.3] transition-opacity duration-700 ${night ? "opacity-100" : "opacity-0"}`} src={imgNegroSinCaja} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[283.476px] left-[32px] right-[-303px] top-[980px]">
        <div className="-translate-y-1/2 absolute h-[253.152px] left-0 right-[355.87px] top-[calc(50%-15.16px)]">
          <div className="absolute bg-[black] border-[0.51px] border-[black] border-solid h-[18.687px] left-0 rounded-[509.339px] top-0 w-[69.335px]">
            <div className="absolute bg-[#00000000] inset-[-0.51px_0_-1.18px_-0.51px] rounded-[509.339px] shadow-[-1.53px_1.53px_0px_0px_white,-1.53px_1.53px_0px_1.02px_black]" />
            <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[8.16px] not-italic text-[7.138px] text-[color:#42c80c] top-[8.58px] whitespace-nowrap">
              <p className="leading-[normal]">✦ CONOCEME ✦</p>
            </div>
          </div>
          <div className="absolute h-[107px] left-0 top-[26.44px] w-[183px]">
            <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-0 not-italic text-[0px] text-white top-[53.5px] whitespace-nowrap">
              <p className="leading-[53.024px] mb-0 text-[49.07px] text-black">SOMOS</p>
              <p className="leading-[53.024px] text-[49.07px] text-[color:#42c80c]">24SIETE</p>
            </div>
          </div>
          <div className="absolute h-[35.375px] left-[-4px] top-[141.84px] w-[265.121px]">
            <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-grold-rounded)] justify-center leading-[0] left-0 not-italic text-[16.52px] text-black top-[35px] w-[245px]">
              <p className="leading-[15.499px] mb-0">24SIETE no es solamente un alfajor: es ese amigo irremplazable,</p>
              <p className="leading-[15.499px]">un compañero que siempre está cuando lo necesitás.</p>
            </div>
          </div>
          <div className="absolute h-[62.298px] left-[-4px] top-[184.96px] w-[265.121px]" />
          <div className="absolute h-[28.959px] left-0 right-0 top-[224.19px]" />
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-grold-rounded)] justify-center leading-[0] left-[-4px] not-italic text-[#d9d8d6] text-[0px] top-[247.84px] w-[254.414px]">
          <p className="text-[16.52px]">
            <span className="font-[family-name:var(--font-grold-rounded)] leading-[15.499px] text-black">{`De día, de noche, en casa, de gira, con fiaca o entrenando. Vivir en `}</span>
            <span className="font-[family-name:var(--font-grold-rounded)] font-bold leading-[15.499px] text-[#42c80c]">#MODO24SIETE</span>
            <span className="font-[family-name:var(--font-grold-rounded)] leading-[15.499px] text-black">{` es no parar y darle para adelante.`}</span>
          </p>
        </div>
        <div className="-translate-y-1/2 absolute h-[283.476px] left-[317.13px] right-[28.55px] top-1/2" />
      </div>
      <div className="absolute bg-white border-[0.51px] border-[black] border-solid bottom-[2856px] drop-shadow-[-1.53px_1.53px_0px_black] left-[28px] rounded-[509.339px] top-[1276px] w-[73px]">
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[8.49px] not-italic text-[9px] text-[color:black] top-[8.99px] whitespace-nowrap">
          <p className="leading-[normal]">✦ AMIGABLE</p>
        </div>
      </div>
      <div className="absolute bg-white border-[0.51px] border-[black] border-solid bottom-[2856px] drop-shadow-[-1.53px_1.53px_0px_black] left-[188px] rounded-[509.339px] top-[1276px] w-[73px]">
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[15.49px] not-italic text-[9px] text-[color:black] top-[8.99px] whitespace-nowrap">
          <p className="leading-[normal]">✦ audaz</p>
        </div>
      </div>
      <div className="absolute bg-[#42c80c] border-[0.51px] border-[black] border-solid bottom-[2856px] drop-shadow-[-1.53px_1.53px_0px_black] left-[109px] rounded-[509.339px] top-[1276px] w-[71px]">
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[10.49px] not-italic text-[9px] text-[color:black] top-[9.15px] whitespace-nowrap">
          <p className="leading-[normal]">✦ ENÉRGICO</p>
        </div>
      </div>
      <div className="absolute bg-[#42c80c] border-[0.51px] border-[black] border-solid bottom-[2856px] drop-shadow-[-1.53px_1.53px_0px_black] left-[269px] rounded-[509.339px] top-[1276px] w-[71px]">
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[17.49px] not-italic text-[9px] text-[color:black] top-[9.15px] whitespace-nowrap">
          <p className="leading-[normal]">✦ cool</p>
        </div>
      </div>
      <div className="absolute flex h-[139.985px] items-center justify-center left-[37px] right-[203.87px] top-[1318.84px]" style={{ containerType: "size" }}>
        <div className="-rotate-2 flex-none h-[hypot(2.91549cqw,96.0977cqh)] w-[hypot(97.0845cqw,-3.90228cqh)]">
          <div className="bg-[white] border-[1.02px] border-[black] border-solid relative rounded-[12.236px] size-full">
            <div className="absolute bg-[#ffffff00] inset-[-1.02px] rounded-[12.236px] shadow-[-4.079px_4.079px_0px_0px_#42c80c,-4.079px_4.079px_0px_1.275px_black]" />
            <div className="absolute content-stretch flex h-[91.773px] items-end left-[25.1px] top-[11.22px]">
              <div className="h-[76.468px] max-h-[76.4697036743164px] max-w-[104.27932739257812px] relative shrink-0 w-[104.277px]">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMascotaEnElGym} />
                </div>
              </div>
            </div>
            <div className="absolute content-stretch flex flex-col items-start left-[52.51px] top-[109.11px]">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[10.197px] text-[color:black] whitespace-nowrap">
                <p className="leading-[normal]">EN EL GYM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[139.977px] items-center justify-center left-[207.8px] right-[33.07px] top-[1318.84px]" style={{ containerType: "size" }}>
        <div className="flex-none h-[hypot(-2.91533cqw,96.0975cqh)] rotate-2 w-[hypot(97.0847cqw,3.90249cqh)]">
          <div className="bg-[white] border-[1.02px] border-[black] border-solid relative rounded-[12.236px] size-full">
            <div className="absolute bg-[#ffffff00] inset-[-1.02px] rounded-[12.236px] shadow-[-4.079px_4.079px_0px_0px_#42c80c,-4.079px_4.079px_0px_1.275px_black]" />
            <div className="absolute content-stretch flex h-[91.773px] items-end left-[42.44px] top-[11.22px]">
              <div className="h-[91.773px] max-h-[91.77274322509766px] max-w-[69.59603118896484px] relative shrink-0 w-[69.596px]">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMascotaConElBajon} />
                </div>
              </div>
            </div>
            <div className="absolute content-stretch flex flex-col items-start left-[44.61px] top-[109.1px]">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[10.197px] text-[color:black] whitespace-nowrap">
                <p className="leading-[normal]">CON EL BAJÓN</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[138.648px] items-center justify-center left-[37px] right-[205.01px] top-[1467.71px]" style={{ containerType: "size" }}>
        <div className="flex-none h-[hypot(-2.20217cqw,97.0448cqh)] rotate-[1.5deg] w-[hypot(97.7978cqw,2.95518cqh)]">
          <div className="bg-[white] border-[1.02px] border-[black] border-solid relative rounded-[12.236px] size-full">
            <div className="absolute bg-[#ffffff00] inset-[-1.02px] rounded-[12.236px] shadow-[-4.079px_4.079px_0px_0px_#42c80c,-4.079px_4.079px_0px_1.275px_black]" />
            <div className="absolute content-stretch flex h-[91.768px] items-center left-[11.22px] right-[11.22px] top-[11.22px]">
              <div className="aspect-[258.9987487792969/97.98371124267578] flex-[1_0_0] min-w-px relative">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMascotaConFiaca} />
                </div>
              </div>
            </div>
            <div className="absolute content-stretch flex flex-col items-start left-[53.53px] top-[109.1px]">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[10.197px] text-[color:black] whitespace-nowrap">
                <p className="leading-[normal]">CON FIACA</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[138.653px] items-center justify-center left-[207.8px] right-[34.21px] top-[1467.71px]" style={{ containerType: "size" }}>
        <div className="flex-none h-[hypot(2.20225cqw,97.0449cqh)] rotate-[-1.5deg] w-[hypot(97.7978cqw,-2.95508cqh)]">
          <div className="bg-[white] border-[1.02px] border-[black] border-solid relative rounded-[12.236px] size-full">
            <div className="absolute bg-[#ffffff00] inset-[-1.02px] rounded-[12.236px] shadow-[-4.079px_4.079px_0px_0px_#42c80c,-4.079px_4.079px_0px_1.275px_black]" />
            <div className="absolute content-stretch flex h-[91.774px] items-end left-[38.38px] top-[11.22px]">
              <div className="h-[86.668px] max-h-[86.67420959472656px] max-w-[77.71770477294922px] relative shrink-0 w-[77.712px]">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMascotaTentada} />
                </div>
              </div>
            </div>
            <div className="absolute content-stretch flex flex-col items-start left-[56.08px] top-[109.11px]">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[10.197px] text-[color:black] whitespace-nowrap">
                <p className="leading-[normal]">TENTADO</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#42c80c] border-[1.22px] border-[black] border-solid h-[535px] left-[32px] overflow-clip right-[34px] rounded-[13.014px] shadow-[-4.067px_4.067px_0px_0px_white,-4.067px_4.067px_0px_1.017px_black] top-[1651px]">
        <div className="absolute inset-[calc(-32.34%-2.01px)_calc(-75.31%-3.06px)_calc(-22.8%-1.78px)_calc(-72.02%-2.98px)]">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
        </div>
        <div className="absolute flex inset-[calc(0%-1.22px)_-1.22px_-1.22px_calc(0%-1.22px)] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
            <div className="relative size-full">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
            </div>
          </div>
        </div>
        <div className="-translate-y-1/2 absolute h-[184.776px] left-[22.37px] right-[59.86px] top-[calc(50%-147.53px)]">
          <div className="absolute bg-[black] border-[0.407px] border-[black] border-solid content-stretch drop-shadow-[-1.22px_1.22px_0px_black] flex items-start left-0 pb-[4.067px] pt-[3.66px] px-[6.914px] rounded-[406.276px] top-0">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[5.694px] text-[color:#42c80c] whitespace-nowrap">
              <p className="leading-[normal]">✦ PARA COMERCIOS ✦</p>
            </div>
          </div>
          <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[22.49px]">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[0px] text-[color:black] w-full">
              <p className="leading-[46px] mb-0 text-[49.07px] text-white">DISTRIBUÍ</p>
              <p className="leading-[46px] text-[49.07px]">24SIETE</p>
            </div>
          </div>
          <div className="absolute content-stretch flex flex-col items-start left-[0.41px] max-w-[195.20782470703125px] pb-[0.305px] top-[126.42px] w-[195.208px]">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[16.52px] text-[color:black] w-[277px]">
              <p className="leading-[15px]">Kioscos, distribuidoras y mayoristas: el equipo comercial te arma una propuesta según tu zona y volumen.</p>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col gap-[4.067px] items-start left-[21.78px] pt-[2.725px] right-[60.45px] top-[204.78px]">
          <div className="content-stretch flex flex-col items-start pb-[0.407px] pt-[0.813px] relative shrink-0 w-full">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[16.52px] text-[color:black] w-[292px]">
              <p className="leading-[normal] whitespace-nowrap">✦ Precio por zona, según el costo de envío</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pb-[0.407px] pt-[0.813px] relative shrink-0 w-full">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[16.52px] text-[color:black] w-[283px]">
              <p className="leading-[normal] whitespace-nowrap">✦ Displays x12 listos para el mostrador</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[11.387px] items-start pb-[0.407px] pt-[0.813px] relative shrink-0 w-full" />
        </div>
      </div>
      <FlipCard
        flipped={form.sent}
        className="absolute h-[229.525px] left-[63px] top-[1924px] w-[269.617px]"
        front={
      <form onSubmit={form.onSubmit} className="absolute inset-0 bg-[white] border-[1.002px] border-[black] border-solid rounded-[12.028px]">
        <div className="absolute bg-[#ffffff00] inset-[-1px] rounded-[12.028px] shadow-[-4.009px_4.009px_0px_0px_#42c80c,-4.009px_4.009px_0px_1.253px_black]" />
        <div className="absolute content-stretch flex flex-col items-start left-[15.03px] right-[15.04px] top-[15.04px]">
          <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[13.03px] text-[color:black] w-full">
            <p className="leading-[normal]">QUIERO DISTRIBUIR</p>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col gap-[3.508px] items-start left-[15.03px] right-[15.04px] top-[37.59px]">
          <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[7.016px] text-[color:black] whitespace-nowrap">
            <p className="leading-[normal]">Nombre y apellido</p>
          </div>
          <input name="nombre" aria-label="Nombre y apellido" type="text" autoComplete="name" required className="bg-[white] border-[1.002px] border-[black] border-solid h-[27.062px] relative rounded-[6.014px] shrink-0 w-full px-[8px] text-[11px] font-[family-name:var(--font-grold-rounded)] text-black outline-none focus:border-[#42c80c]" />
        </div>
        <div className="absolute content-stretch flex flex-col gap-[3.508px] items-start left-[15.03px] right-[15.04px] top-[85.2px]">
          <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[7.016px] text-[color:black] whitespace-nowrap">
            <p className="leading-[normal]">Comercio</p>
          </div>
          <input name="comercio" aria-label="Comercio" type="text" autoComplete="organization" required className="bg-[white] border-[1.002px] border-[black] border-solid h-[27.062px] relative rounded-[6.014px] shrink-0 w-full px-[8px] text-[11px] font-[family-name:var(--font-grold-rounded)] text-black outline-none focus:border-[#42c80c]" />
        </div>
        <div className="absolute content-stretch flex flex-wrap gap-[6.013766765594482px_6.014px] h-[40.593px] items-start left-[15.03px] right-[15.04px] top-[132.8px]">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3.508px] items-start min-w-px relative self-stretch">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[7.016px] text-[color:black] whitespace-nowrap">
              <p className="leading-[normal]">Localidad</p>
            </div>
            <input name="localidad" aria-label="Localidad" type="text" autoComplete="address-level2" required className="bg-[white] border-[1.002px] border-[black] border-solid h-[27.062px] relative rounded-[6.014px] shrink-0 w-full px-[8px] text-[11px] font-[family-name:var(--font-grold-rounded)] text-black outline-none focus:border-[#42c80c]" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3.508px] items-start min-w-px relative self-stretch">
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[7.016px] text-[color:black] whitespace-nowrap">
              <p className="leading-[normal]">WhatsApp</p>
            </div>
            <input name="whatsapp" aria-label="WhatsApp" type="tel" autoComplete="tel" required className="bg-[white] border-[1.002px] border-[black] border-solid h-[27.062px] relative rounded-[6.014px] shrink-0 w-full px-[8px] text-[11px] font-[family-name:var(--font-grold-rounded)] text-black outline-none focus:border-[#42c80c]" />
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col h-[32.073px] items-start left-[15.03px] pt-[3.007px] top-[180.41px]">
          <button type="submit" disabled={form.sending} className="cursor-pointer disabled:cursor-wait bg-[black] border-[1.002px] border-[black] border-solid content-stretch flex flex-col h-[29.067px] items-center justify-center pb-[8.269px] pt-[7.768px] w-[239.5px] relative rounded-[7.016px] shrink-0 transition-transform duration-150 active:-translate-x-[1px] active:translate-y-[1px]">
            <div className="absolute bg-[#ffffff00] h-[29.067px] left-[-1px] right-[-1.92px] rounded-[7.016px] shadow-[-2.005px_2.005px_0px_0px_#42c80c,-2.005px_2.005px_0px_1.253px_black] top-[-1px]" />
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[9.021px] text-[color:white] text-center whitespace-nowrap">
              <p className="leading-[normal]">{form.sending ? "ENVIANDO…" : "✦ CONTACTANOS ✦"}</p>
            </div>
          </button>
        </div>
              {form.status === "error" && (
          <p role="alert" className="absolute left-[15.03px] right-[15.04px] top-[213px] font-[family-name:var(--font-grold-rounded)] font-bold text-[7.5px] leading-[8.5px] text-[#c81414]">
            {form.error}
          </p>
        )}
      </form>
        }
        back={
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-[6px] bg-[white] border-[1.002px] border-[black] border-solid rounded-[12.028px] px-[18px] text-center">
            <div className="absolute bg-[#ffffff00] inset-[-1px] rounded-[12.028px] shadow-[-4.009px_4.009px_0px_0px_#42c80c,-4.009px_4.009px_0px_1.253px_black]" />
            <img alt="" src={imgPersonajeSeguimos} className="home-char-active relative size-[88px] object-contain" />
            <p className="relative font-[family-name:var(--font-cubano)] text-[19px] leading-[20px] text-black uppercase">¡Formulario enviado!</p>
            <p className="relative font-[family-name:var(--font-grold-rounded)] font-bold text-[11px] leading-[14px] text-black">Te estaremos contactando a la brevedad.</p>
          </div>
        }
      />
      <div className="absolute flex h-[912px] items-center justify-center left-[-14px] top-[2243px] w-[427px]">
        <div className="flex-none rotate-90">
          <div className="bg-black h-[427px] relative w-[912px]" />
        </div>
      </div>
      <div className="absolute flex h-[1052px] items-center justify-center left-[-292.67px] top-[2173px] w-[1050.339px]">
        <div className="flex-none rotate-90">
          <div className="h-[1050.339px] relative w-[1052px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMaskGroup} />
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[53.99%_-1.74%_24.77%_-1.49%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
          <div className="relative size-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
          </div>
        </div>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-grold-rounded)] justify-center leading-[0] left-[25px] not-italic text-[16.52px] text-white top-[2435.5px] w-[295px]">
        <p className="leading-[23px]">Lanzamiento de noviembre 2026: photocall, juegos, la mascota en persona y 24SIETE para todos.</p>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[25px] not-italic text-[49.07px] text-white top-[2333px] w-[304px]">
        <p className="leading-[51px] mb-0">La noche</p>
        <p className="leading-[51px]">que salimos</p>
      </div>
      <div className="absolute flex h-[133.904px] items-center justify-center left-[32.44px] right-[36.24px] top-[2957px]" style={{ containerType: "size" }}>
        <div className="flex-none h-[hypot(-0.670973cqw,95.6843cqh)] rotate-1 w-[hypot(99.329cqw,4.31573cqh)]">
          <div className="bg-[black] border-[1.025px] border-[black] border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-[1.025px] relative rounded-[11.277px] shadow-[-4.101px_4.101px_0px_0px_#42c80c,-4.101px_4.101px_0px_1.281px_black] size-full">
            <div className="flex-[1_0_0] min-h-px relative w-full">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[174.14%] left-0 max-w-none top-[-22.24%] w-full" src={imgInvitadoProbandoUnAlfajor24SieteDuranteUnaEntrevista} />
              </div>
            </div>
            <div className="absolute bg-[white] border-[0.513px] border-[black] border-solid bottom-[7.18px] content-stretch drop-shadow-[-1.538px_1.538px_0px_black] flex flex-col items-start left-[7.18px] px-[6.664px] py-[4.101px] rounded-[512.068px]">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[6.664px] text-[color:black] whitespace-nowrap">
                <p className="leading-[normal]">PRIMER MORDISCO</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[132.043px] items-center justify-center left-[204px] right-[35.99px] top-[2813px]" style={{ containerType: "size" }}>
        <div className="-rotate-1 flex-none h-[hypot(1.39256cqw,97.8881cqh)] w-[hypot(98.6074cqw,-2.11188cqh)]">
          <div className="bg-[black] border-[1.034px] border-[black] border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-[1.034px] relative rounded-[11.376px] shadow-[-4.137px_4.137px_0px_0px_#42c80c,-4.137px_4.137px_0px_1.293px_black] size-full">
            <div className="flex-[1_0_0] min-h-px relative w-full">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-full left-[-10.52%] max-w-none top-0 w-[121.04%]" src={imgInvitadoPosandoEnElPhotocallDe24Siete} />
              </div>
            </div>
            <div className="absolute bg-[white] border-[0.517px] border-[black] border-solid bottom-[7.24px] content-stretch drop-shadow-[-1.551px_1.551px_0px_black] flex flex-col items-start left-[7.24px] px-[6.722px] py-[4.137px] rounded-[516.58px]">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[6.722px] text-[color:black] whitespace-nowrap">
                <p className="leading-[normal]">CUANDO TE PINTE</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[134.83px] items-center justify-center left-[33px] right-[204.16px] top-[2814px]" style={{ containerType: "size" }}>
        <div className="flex-none h-[hypot(-2.07465cqw,96.8649cqh)] rotate-[1.5deg] w-[hypot(97.9254cqw,3.1351cqh)]">
          <div className="bg-[black] border-[1.045px] border-[black] border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-[1.045px] relative rounded-[11.497px] shadow-[-4.181px_4.181px_0px_0px_#42c80c,-4.181px_4.181px_0px_1.306px_black] size-full">
            <div className="flex-[1_0_0] min-h-px relative w-full">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-full left-[-10.52%] max-w-none top-0 w-[121.04%]" src={imgInvitadaPosandoEnElPhotocallDe24Siete} />
              </div>
            </div>
            <div className="absolute bg-[white] border-[0.523px] border-[black] border-solid bottom-[7.32px] content-stretch drop-shadow-[-1.568px_1.568px_0px_black] flex flex-col items-start left-[7.31px] px-[6.794px] py-[4.181px] rounded-[522.066px]">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[6.794px] text-[color:black] whitespace-nowrap">
                <p className="leading-[normal]">PHOTOCALL</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[85.805px] items-center justify-center left-[262.57px] right-[34.52px] top-[2720.2px]" style={{ containerType: "size" }}>
        <div className="flex-none h-[hypot(-2.07465cqw,96.8649cqh)] rotate-[1.5deg] w-[hypot(97.9254cqw,3.1351cqh)]">
          <div className="bg-[black] border-[0.665px] border-[black] border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-[0.665px] relative rounded-[7.317px] shadow-[-2.661px_2.661px_0px_0px_#42c80c,-2.661px_2.661px_0px_0.831px_black] size-full">
            <div className="flex-[1_0_0] min-h-px relative w-full">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-full left-[-10.52%] max-w-none top-0 w-[121.04%]" src={imgInvitadaJugandoALaMaquinaDePremios24Siete} />
              </div>
            </div>
            <div className="absolute bg-[white] border-[0.333px] border-[black] border-solid bottom-[4.66px] content-stretch drop-shadow-[-0.998px_0.998px_0px_black] flex flex-col items-start left-[4.66px] px-[4.323px] py-[2.661px] rounded-[332.24px]">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[4.323px] text-[color:black] whitespace-nowrap">
                <p className="leading-[normal]">MÁQUINA DE PREMIOS</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[179.336px] items-center justify-center left-[28px] right-[156.11px] top-[2627px]" style={{ containerType: "size" }}>
        <div className="-rotate-1 flex-none h-[hypot(1.4066cqw,97.9091cqh)] w-[hypot(98.5934cqw,-2.09095cqh)]">
          <div className="bg-[black] border-[0.665px] border-[black] border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-[0.665px] relative rounded-[7.317px] shadow-[-2.661px_2.661px_0px_0px_#42c80c,-2.661px_2.661px_0px_0.831px_black] size-full">
            <div className="flex-[1_0_0] min-h-px relative w-full">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-full left-[-11.24%] max-w-none top-0 w-[122.49%]" src={imgLaMascota24SieteBailandoEnLaFiestaDeLanzamiento} />
              </div>
            </div>
            <div className="absolute bg-[white] border-[0.333px] border-[black] border-solid bottom-[4.65px] content-stretch drop-shadow-[-0.998px_0.998px_0px_black] flex flex-col items-start left-[4.65px] pb-[3.659px] pt-[3.326px] px-[5.322px] rounded-[332.267px]">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[4.989px] text-[color:black] whitespace-nowrap">
                <p className="leading-[normal]">✦ LA MASCOTA EN PERSONA</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[86.339px] items-center justify-center left-[261px] right-[35.44px] top-[2623px]" style={{ containerType: "size" }}>
        <div className="flex-none h-[hypot(2.07465cqw,96.8649cqh)] rotate-[-1.5deg] w-[hypot(97.9254cqw,-3.13511cqh)]">
          <div className="bg-[black] border-[0.669px] border-[black] border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-[0.669px] relative rounded-[7.362px] shadow-[-2.677px_2.677px_0px_0px_#42c80c,-2.677px_2.677px_0px_0.837px_black] size-full">
            <div className="flex-[1_0_0] min-h-px relative w-full">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-full left-[-10.52%] max-w-none top-0 w-[121.04%]" src={imgInvitadoJugandoAlMemotest24SieteEnUnaPantalla} />
              </div>
            </div>
            <div className="absolute bg-[white] border-[0.335px] border-[black] border-solid bottom-[4.69px] content-stretch drop-shadow-[-1.004px_1.004px_0px_black] flex flex-col items-start left-[4.68px] px-[4.35px] py-[2.677px] rounded-[334.309px]">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[4.35px] text-[color:black] whitespace-nowrap">
                <p className="leading-[normal]">MEMOTEST</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[132.459px] items-center justify-center left-[31.05px] right-[34.22px] top-[2478.66px]" style={{ containerType: "size" }}>
        <div className="flex-none h-[hypot(0.290119cqw,98.0943cqh)] rotate-[-0.43deg] w-[hypot(99.7099cqw,-1.90575cqh)]">
          <div className="bg-[black] border-[1.04px] border-[black] border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-[1.04px] relative rounded-[11.435px] shadow-[-4.158px_4.158px_0px_0px_#42c80c,-4.158px_4.158px_0px_1.299px_black] size-full">
            <div className="flex-[1_0_0] min-h-px relative w-full">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[173.91%] left-0 max-w-none top-[-36.95%] w-full" src={imgDisplaysDeAlfajores24SieteNegrosYBlancosConLaCiudadDeFondo} />
              </div>
            </div>
            <div className="absolute bg-[white] border-[0.52px] border-[black] border-solid bottom-[7.28px] content-stretch drop-shadow-[-1.559px_1.559px_0px_black] flex flex-col items-start left-[7.27px] px-[6.757px] py-[4.158px] rounded-[519.233px]">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[6.757px] text-[color:black] whitespace-nowrap">
                <p className="leading-[normal]">LOS DISPLAYS</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] left-[26px] not-italic text-[49.07px] text-black top-[3247px] w-[265px] whitespace-pre-wrap">
        <p className="leading-[57px] mb-0">{`¿Dudas a `}</p>
        <p className="leading-[57px]">las 3 AM?</p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[5.551px] items-start left-[28px] right-[34px] top-[3326px]">
        {HOME_FAQS.map((faq, i) => {
          const isOpen = openFaq === i
          return (
            <div key={faq.question} className="bg-[white] border-[0.694px] border-[black] border-solid content-stretch flex flex-col items-start p-[0.694px] relative rounded-[6.245px] shrink-0 w-full">
              <div className="absolute bg-[#ffffff00] inset-[-0.69px_-0.69px_-0.57px_-0.69px] rounded-[6.245px] shadow-[-2.776px_2.776px_0px_0px_#42c80c,-2.776px_2.776px_0px_0.867px_black]" />
              <button
                type="button"
                onClick={() => faq.answer && setOpenFaq(isOpen ? null : i)}
                aria-expanded={faq.answer ? isOpen : undefined}
                className={`content-stretch flex items-center justify-between px-[8.327px] py-[7.633px] relative shrink-0 w-full text-left ${faq.answer ? "cursor-pointer" : "cursor-default"} ${isOpen ? "mb-[-0.347px]" : ""}`}
              >
                <span className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[13px] text-[color:black] whitespace-nowrap">
                  <span className="leading-[normal]">{faq.question}</span>
                </span>
                <span className={`${isOpen ? "bg-[#42c80c]" : "bg-[white]"} border-[0.347px] border-[black] border-solid content-stretch drop-shadow-[-1.041px_1.041px_0px_black] flex h-[13.878px] items-center justify-center px-[5.35px] py-[0.347px] relative rounded-[346.592px] shrink-0`}>
                  <span className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[7.633px] text-[color:black] text-center whitespace-nowrap">
                    <span className="leading-[normal]">{isOpen ? "−" : "+"}</span>
                  </span>
                </span>
              </button>
              {isOpen && (
                <div className="content-stretch flex flex-col items-start pb-[8.531px] px-[8.327px] relative shrink-0 w-full">
                  <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-grold-rounded)] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-[color:#1e252c] w-full">
                    <p className="leading-[14px]">{faq.answer}</p>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
      <div className="absolute left-[230px] size-[167px] top-[3157px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPersonajeAyuda2} />
      </div>
      <div className="absolute bg-[#38c305] h-[826px] left-0 top-[3586px] w-[402px]" />
      <div className="absolute h-[1028px] left-[-215px] top-[3586px] w-[1736px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMaskGroup1} />
      </div>
      <div className="absolute flex inset-[86.37%_0_-6.26%_0] items-center justify-center" style={{ containerType: "size" }}>
        <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
          <div className="relative size-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
          </div>
        </div>
      </div>
      <div className="absolute inset-[91.39%_-40.83%_-0.01%_-44.01%]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector4} />
      </div>
      <div className="absolute border-[1.211px] border-[#231f20] border-solid inset-[3648px_33px_59px_33px] overflow-clip rounded-[16.957px] shadow-[-6.056px_6.056px_0px_0px_white,-6.056px_6.056px_0px_1.514px_#231f20]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 336 445' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(15.12 0 0 13.35 168 0)'><stop stop-color='rgba(255,206,24,0.08)' offset='0'/><stop stop-color='rgba(255,206,24,0)' offset='0.7'/></radialGradient></defs></svg>\"), linear-gradient(90deg, rgb(0, 0, 0) 0%, rgb(0, 0, 0) 100%)" }}>
        <div className="absolute content-stretch flex flex-col items-start justify-center left-[-251.93px] overflow-clip right-[-219.93px] rounded-[12.112px] top-[46.03px]">
          <div className="h-[356px] relative shrink-0 w-[837px]">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%+0.22px)] top-[calc(50%-157.41px)]">
              <div className="content-center flex flex-wrap gap-[8.478321075439453px_6.722px] items-center justify-center relative shrink-0">
                <div className="content-stretch flex flex-col h-[42.593px] items-center justify-center pl-[0.34px] relative shrink-0 w-[42.933px]" />
                <div className="content-stretch flex flex-col h-[43.279px] items-center justify-center relative shrink-0">
                  <div className="flex items-center justify-center relative shrink-0 size-[43.279px]">
                    <div className="-rotate-3 flex-none">
                      <a className="bg-white border-[#231f20] border-[length:1.211px] border-solid content-stretch cursor-pointer flex items-center justify-center relative rounded-[12.112px] size-[41.18px]" href={`mailto:${MAIL_INFO}`} aria-label="Escribinos por mail">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#ffffff00] h-[41.182px] left-[calc(50%+0.41px)] rounded-[12.112px] shadow-[-2.422px_2.422px_0px_0px_#38d430,-2.422px_2.422px_0px_1.514px_black] top-[calc(50%+0.41px)] w-[41.176px]" />
                        <div className="max-w-[41.18043899536133px] relative shrink-0 size-[21.801px]">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent1} />
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col h-[42.593px] items-center justify-center relative shrink-0">
                  <div className="flex items-center justify-center relative shrink-0 size-[42.593px]">
                    <div className="flex-none rotate-2">
                      <a className="bg-white border-[#231f20] border-[length:1.211px] border-solid content-stretch cursor-pointer flex items-center justify-center relative rounded-[12.112px] size-[41.18px]" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Seguinos en Instagram">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#ffffff00] left-[calc(50%+0.41px)] rounded-[12.112px] shadow-[-2.422px_2.422px_0px_0px_#38d430,-2.422px_2.422px_0px_1.514px_#231f20] size-[41.181px] top-[calc(50%+0.41px)]" />
                        <div className="max-w-[41.18042755126953px] relative shrink-0 size-[21.803px]">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent2} />
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 size-[43.279px]" />
              </div>
            </div>
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%-0.17px)] top-[calc(50%-85.84px)]">
              <div className="content-stretch flex flex-col gap-[10.289px] items-center pb-[0.006px] pt-[5.45px] relative shrink-0 w-full">
                <div className="content-stretch flex flex-col gap-[3.743px] items-center relative shrink-0">
                  <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic opacity-[0.85] relative shrink-0 text-[7.449px] text-center text-white tracking-[0.9447px] uppercase whitespace-nowrap">
                    <p className="leading-[11.022px]">{`Consultas `}</p>
                  </div>
                  <div className="content-stretch flex flex-col items-center relative shrink-0">
                    <a className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[#38d430] text-[12.839px] text-center tracking-[0.5814px] uppercase whitespace-nowrap" href={`mailto:${MAIL_INFO}`}>
                      <p className="cursor-pointer">
                        <span className="leading-[18.168px]">info</span>
                        <span className="leading-[18.168px] underline">@24sietealfajor.com</span>
                        <span className="leading-[18.168px]">.ar</span>
                      </p>
                    </a>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[3.749px] items-center relative shrink-0">
                  <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic opacity-[0.85] relative shrink-0 text-[7.328px] text-center text-white tracking-[0.9447px] uppercase whitespace-nowrap">
                    <p className="leading-[11.022px]">colaboraciones</p>
                  </div>
                  <div className="content-stretch flex flex-col items-center min-w-[186.31716918945312px] relative shrink-0">
                    <a className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[#38d430] text-[12.839px] text-center text-shadow-[1.211px_1.211px_0px_#1f1618] tracking-[0.5814px] uppercase whitespace-nowrap" href={`mailto:${MAIL_COMERCIAL}`}>
                      <p className="cursor-pointer">
                        <span className="leading-[18.168px]">COMERCIAL</span>
                        <span className="leading-[18.168px] underline">
                          @24SIETEALFAJOR.com
                        </span>
                        <span className="leading-[18.168px]">.AR</span>
                      </p>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start justify-center left-[calc(50%+0.22px)] min-w-[290.685302734375px] pt-[6.056px] top-[calc(50%+46.6px)]">
              <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full">
                <div className="content-stretch flex items-start max-w-[290.685302734375px] mb-[-0.606px] relative shrink-0 w-[169.566px]">
                  <div className="h-[198.029px] relative shrink-0 w-[165.327px]">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt="" className="absolute h-[134.79%] left-[-19.21%] max-w-none top-[-15.62%] w-[142.82%]" src={imgLogo24Siete} />
                    </div>
                  </div>
                </div>
                <div className="h-[21.801px] max-w-[290.685302734375px] relative shrink-0 w-[91.445px]" />
              </div>
            </div>
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%+0.22px)] top-[calc(50%+148.15px)]">
              <div className="h-[20.59px] relative shrink-0 w-[100.735px]">
              </div>
            </div>
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%+4.46px)] top-[calc(50%+173.25px)] w-[176.834px]">
              <div className="content-start flex flex-wrap gap-[2.422377586364746px_9.69px] items-start justify-center relative shrink-0">
                <div className="content-stretch flex flex-col h-[9.69px] items-start opacity-[0.8] relative shrink-0">
                  <span className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[6.662px] text-white tracking-[0.5329px] uppercase whitespace-nowrap">
                    <p className="cursor-pointer leading-[9.326px]">Envíos</p>
                  </span>
                </div>
                <div className="content-stretch flex flex-col h-[9.69px] items-start opacity-[0.8] relative shrink-0">
                  <Link className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[6.662px] text-white tracking-[0.5329px] uppercase whitespace-nowrap" href="/privacidad">
                    <p className="cursor-pointer font-[family-name:var(--font-cubano)] leading-[9.326px]">
                      Privacidad
                    </p>
                  </Link>
                </div>
                <div className="content-stretch flex flex-col h-[9.69px] items-start opacity-[0.8] relative shrink-0">
                  <span className="[word-break:break-word] flex flex-col font-[family-name:var(--font-cubano)] justify-center leading-[0] not-italic relative shrink-0 text-[6.662px] text-white tracking-[0.5329px] uppercase whitespace-nowrap">
                    <p className="cursor-pointer font-[family-name:var(--font-cubano)] leading-[9.326px]">
                      Términos y condiciones
                    </p>
                  </span>
                </div>
                <div className="content-stretch flex flex-col h-[9.69px] items-start opacity-[0.8] relative shrink-0 w-[42.997px]" />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute contents left-[163.79px] top-[-121.72px]">
          <div className="absolute h-[690.378px] left-[165px] overflow-clip top-[-120.51px] w-[885.379px]">
            <img alt="" aria-hidden="true" className="absolute block inset-0 max-w-none size-full pointer-events-none" src={imgDotsPattern} />
            <div className="absolute flex inset-[19.92%_86.51%_76.54%_10.73%] items-center justify-center" style={{ containerType: "size" }}>
              <div className="-rotate-18 flex-none h-[hypot(24.5237cqw,75.4763cqh)] w-[hypot(75.4763cqw,-24.5237cqh)]">
                <div className="content-stretch flex items-start relative size-full">
                  <div className="relative shrink-0 size-[19.379px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent3} />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute flex inset-[68.15%_87.74%_28.87%_9.94%] items-center justify-center" style={{ containerType: "size" }}>
              <div className="-rotate-8 flex-none h-[hypot(12.3223cqw,87.6777cqh)] w-[hypot(87.6777cqw,-12.3223cqh)]">
                <div className="content-stretch flex items-start relative size-full">
                  <div className="relative shrink-0 size-[18.168px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent4} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[-659px] top-[3527.49px]">
        <div className="absolute h-[690.378px] left-[-659px] overflow-clip top-[3527.49px] w-[885.379px]" style={{ clipPath: "inset(120.51px 0 124.87px 692px round 16.957px)" }}>
          <img alt="" aria-hidden="true" className="absolute block inset-0 max-w-none size-full pointer-events-none" src={imgDotsPattern} />
          <div className="absolute flex inset-[69.6%_15.22%_27.55%_82.56%] items-center justify-center" style={{ containerType: "size" }}>
            <div className="flex-none h-[hypot(-14.9896cqw,85.0104cqh)] rotate-10 w-[hypot(85.0104cqw,14.9896cqh)]">
              <div className="content-stretch flex items-start relative size-full">
                <div className="relative shrink-0 size-[16.957px]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent5} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex inset-[22.82%_15.21%_73.32%_81.77%] items-center justify-center" style={{ containerType: "size" }}>
            <div className="flex-none h-[hypot(-21.1325cqw,78.8675cqh)] rotate-15 w-[hypot(78.8675cqw,21.1325cqh)]">
              <div className="content-stretch flex items-start relative size-full">
                <div className="relative shrink-0 size-[21.801px]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent6} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

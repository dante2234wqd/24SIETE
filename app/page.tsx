import HomeSwitch from "@/components/24siete/home-switch";
import { headers } from "next/headers";
import Link from "next/link";

// mismos destinos y textos que el menú visible de la landing
const HIDDEN_NAV = [
  { href: "/", label: "YO SOY 24SIETE" },
  { href: "/#distribui", label: "DISTRIBUÍ 24SIETE" },
  { href: "/#ayuda", label: "PREGUNTAS FRECUENTES" },
  { href: "/privacidad", label: "PRIVACIDAD" },
];

const SCALE_SCRIPT = `document.head.appendChild(Object.assign(document.createElement("style"),{textContent:":root{--hs-d:"+innerHeight/1028+";--hs-m:"+document.documentElement.clientWidth/402+"}"}))`;

export default async function HomePage() {
  const h = await headers();
  const initialMobile = h.get("sec-ch-ua-mobile") === "?1" || /Mobi|Android|iPhone|iPod/i.test(h.get("user-agent") ?? "");

  return (
    <>
      {/* H1 real con la marca, invisible: los títulos de la landing son imágenes.
          Va fuera del stage escalado y se renderiza siempre (también en el HTML
          del servidor, antes de saber si la pantalla es desktop o mobile) */}
      <h1 className="visually-hidden">24SIETE: alfajor negro y blanco de 70 g</h1>

      {/* Menú de texto invisible, con los mismos links y textos que el menú
          visible: la landing elige su versión en el navegador, así que sin esto
          el HTML del servidor no traía ningún link. tabIndex -1: Tab los saltea
          (el foco no cae en links invisibles) y van directo al menú visible */}
      <nav aria-label="Principal" className="visually-hidden">
        <ul>
          {HIDDEN_NAV.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} tabIndex={-1}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <script dangerouslySetInnerHTML={{ __html: SCALE_SCRIPT }} />
      <HomeSwitch initialMobile={initialMobile} />
    </>
  );
}

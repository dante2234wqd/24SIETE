import HomeSwitch from "@/components/24siete/home-switch";
import { headers } from "next/headers";
import Link from "next/link";

// Datos estructurados de los productos, solo en la home. Sin precio, stock,
// reseñas ni calificaciones: no hay datos confirmados.
const SITE_URL = "https://www.alfajor24siete.com.ar";
const PRODUCTS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    { name: "Alfajor negro 24SIETE", description: "Alfajor negro 24SIETE de 70 g, relleno con súper dulce de leche y baño de repostería semiamargo.", image: "2-4-siete-0-0-6-5-1.webp" },
    { name: "Alfajor blanco 24SIETE", description: "Alfajor blanco 24SIETE de 70 g, relleno con súper dulce de leche y baño de repostería blanco.", image: "2-4-siete-0-0-5-2-1.webp" },
  ].map((p) => ({
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: `${SITE_URL}/assets/home/${p.image}`,
    brand: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "24SIETE" },
    weight: { "@type": "QuantitativeValue", value: 70, unitCode: "GRM" },
  })),
};

// mismos destinos y textos que el menú visible de la landing
const HIDDEN_NAV = [
  { href: "/", label: "YO SOY 24SIETE" },
  { href: "/donde-estamos", label: "¿DONDE ESTAMOS?" },
  { href: "/faqs", label: "FAQS" },
  { href: "/activate", label: "ACTIVATE" },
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

      <script
        type="application/ld+json"
        // contenido fijo definido arriba (no viene del usuario)
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRODUCTS_JSON_LD) }}
      />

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

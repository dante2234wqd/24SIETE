import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import DondeEstamos from "@/components/24siete/donde-estamos";
import DondeEstamosMobile from "@/components/24siete/donde-estamos-mobile";

// Metadata neutra: todavía no hay locales confirmados, así que no promete ninguno.
export const metadata: Metadata = pageMeta("¿Dónde estamos?", "Próximamente vas a poder encontrar 24SIETE cerca tuyo. Alfajor negro y blanco de 70 g, hecho en Buenos Aires.", "/donde-estamos");

export default function DondeEstamosPage() {
  return (
    <>
      <h1 className="visually-hidden">¿Dónde comprar 24SIETE?</h1>
      <div className="hidden md:block home-desktop-only">
        <DondeEstamos />
      </div>
      <div className="md:hidden home-mobile-only">
        <DondeEstamosMobile />
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Faqs from "@/components/24siete/faqs";
import FaqsMobile from "@/components/24siete/faqs-mobile";

// metadata propia (con la plantilla "%s | 24SIETE" del layout) y canonical
// propia: sin esto heredaba la de la home ("/") del layout raíz
export const metadata: Metadata = pageMeta("Preguntas frecuentes", "Resolvé tus dudas sobre 24SIETE, el alfajor negro y blanco de 70 g.", "/faqs");

export default function FaqsPage() {
  return (
    <>
      <h1 className="visually-hidden">Preguntas frecuentes sobre 24SIETE</h1>
      <div className="hidden md:block home-desktop-only">
        <Faqs />
      </div>
      <div className="md:hidden home-mobile-only">
        <FaqsMobile />
      </div>
    </>
  );
}

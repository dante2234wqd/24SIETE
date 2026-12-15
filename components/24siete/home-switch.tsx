"use client"

import HomeDesktop from "./home-desktop"
import HomeMobile from "./home-mobile"
import { useIsMobileLayout } from "@/hooks/use-is-mobile-layout"

export default function HomeSwitch({ initialMobile }: { initialMobile: boolean }) {
  const isMobile = useIsMobileLayout(initialMobile)
  return isMobile ? (
    <div className="md:hidden home-mobile-only">
      <HomeMobile />
    </div>
  ) : (
    <div className="hidden md:block home-desktop-only">
      <HomeDesktop />
    </div>
  )
}

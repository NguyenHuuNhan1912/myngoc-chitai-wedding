import "lenis/dist/lenis.css"
import { ReactLenis, useLenis, type LenisRef } from "lenis/react"
import { useEffect, useRef } from "react"

import { gsap, ScrollTrigger } from "~/lib/gsap"

/** Lenis cuộn mượt, chạy chung nhịp với GSAP để ScrollTrigger không bị lệch. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<LenisRef>(null)

  useEffect(() => {
    const tick = (time: number) => ref.current?.lenis?.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => gsap.ticker.remove(tick)
  }, [])

  return (
    <ReactLenis
      root
      ref={ref}
      options={{ autoRaf: false, anchors: true, lerp: 0.09 }}
    >
      <Sync />
      {children}
    </ReactLenis>
  )
}

function Sync() {
  useLenis(() => ScrollTrigger.update())
  return null
}

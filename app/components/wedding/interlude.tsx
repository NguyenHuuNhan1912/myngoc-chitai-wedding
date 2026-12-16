import { useRef } from "react"

// Ảnh này tràn cả màn hình nên dùng thẳng ảnh gốc, không qua bản nén
import handKiss from "~/assets/1795098409892_8845724142969853297_8845724142969853297_e272901eb67afa1c3386ddbe66a0e579.jpg"
import { gsap, MOTION_OK, useGSAP } from "~/lib/gsap"
import { photoAlt } from "~/lib/photos"
import { coupleName, wedding } from "~/lib/wedding"

/** Cảnh chuyển: khung ảnh hình vòm nở ra tràn màn hình theo tay cuộn. */
export function Interlude() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // Màn hình ngang cần khung rộng và phóng ít hơn để không cắt mất mặt
        const wide = innerWidth > innerHeight
        const start = wide
          ? "inset(10% 16% 10% 16% round 24vw 24vw 0vw 0vw)"
          : "inset(16% 20% 16% 20% round 50vw 50vw 0vw 0vw)"
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: ref.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5,
            },
          })
          .fromTo(
            ".window",
            { clipPath: start },
            {
              clipPath: "inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)",
              duration: 1,
            }
          )
          .fromTo(
            "img",
            { scale: wide ? 1.08 : 1.3 },
            { scale: 1, duration: 1.4 },
            0
          )
          .from(".shade", { autoAlpha: 0, duration: 0.4 }, 0.7)
          .from(
            ".caption > *",
            { y: 50, autoAlpha: 0, duration: 0.3, stagger: 0.12 },
            0.85
          )
          .to({}, { duration: 0.25 })
      })
    },
    { scope: ref }
  )

  return (
    <section
      ref={ref}
      className="relative bg-cream motion-safe:h-[230svh]"
      aria-label={coupleName}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-0 pattern-wine" aria-hidden="true" />
        <div className="window absolute inset-0 overflow-hidden">
          <img
            src={handKiss}
            alt={photoAlt["hand-kiss"]}
            width={1707}
            height={2560}
            decoding="async"
            loading="lazy"
            className="size-full object-cover object-[24%_52%]"
          />
          <div className="shade absolute inset-0 bg-linear-to-t from-wine-deep/90 via-wine-deep/15 to-transparent" />
          <div className="caption absolute inset-x-0 bottom-[9svh] flex flex-col items-center gap-3 px-6 text-center">
            <span className="eyebrow text-gold-light">Save the Date</span>
            <p className="font-script text-[clamp(52px,9vw,116px)] leading-[1.1] text-[#FFF6DF]">
              Chung đôi hạnh phúc
            </p>
            <span className="font-display text-lg tracking-[0.2em] text-gold-light lining-nums">
              {wedding.date}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

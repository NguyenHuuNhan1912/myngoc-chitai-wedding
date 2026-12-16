import { useRef } from "react"

import cloud from "~/assets/ornaments/cloud.svg"
import { gsap, MOTION_OK, useGSAP } from "~/lib/gsap"
import { cn } from "~/lib/utils"

const HY_HALF =
  "M27 3V24M12 24H42M14 33H40V47H14ZM20 51V58M34 51V58M12 71H42V92H12Z"

/** Chữ Song Hỷ vẽ bằng nét, không cần tải font chữ Hán. */
export function Hy({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 96"
      fill="none"
      stroke="currentColor"
      strokeWidth="6.5"
      className={cn("inline-block size-[1em]", className)}
      aria-hidden="true"
    >
      <path d={HY_HALF} />
      <path d={HY_HALF} transform="translate(46 0)" />
      <path d="M3 12H97M2 62H98" />
    </svg>
  )
}

const BRANCHES: [string, number][] = [
  ["M0 214C40 190 80 160 120 128", 5],
  ["M120 128C160 96 200 70 250 52", 3.6],
  ["M250 52C272 44 292 35 316 22", 2.2],
  ["M120 128C130 100 128 82 140 60", 2.4],
  ["M190 82C205 90 224 94 240 104", 1.8],
  ["M70 168C60 150 62 130 50 112", 2.2],
  ["M228 60C236 68 240 72 254 76", 1.4],
  ["M140 60C146 50 152 44 162 40", 1.4],
]
const FLOWERS = [
  [50, 112, 1.2, 5],
  [86, 152, 0.9, 40],
  [122, 124, 1.45, 12],
  [140, 60, 1.1, 30],
  [196, 80, 1.2, -8],
  [240, 104, 1, -20],
  [250, 52, 1, 20],
  [302, 28, 0.75, 0],
]
const BUDS = [
  [30, 196, -30],
  [64, 132, -60],
  [162, 40, 60],
  [214, 70, -10],
  [254, 76, 110],
]

/** Cành mai vàng: cành tự vẽ ra rồi hoa nở lần lượt khi cuộn tới. */
export function Blossom({
  className,
  delay = 0,
}: {
  className?: string
  delay?: number
}) {
  const ref = useRef<SVGSVGElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap
          .timeline({
            delay,
            scrollTrigger: { trigger: ref.current, start: "top 92%" },
          })
          .from(".branch", {
            drawSVG: "0%",
            duration: 1.5,
            stagger: 0.14,
            ease: "power2.inOut",
          })
          .from(
            ".bloom",
            {
              scale: 0,
              rotation: -120,
              transformOrigin: "50% 50%",
              duration: 1.1,
              stagger: 0.09,
              ease: "back.out(2)",
            },
            0.7
          )
        gsap.to(ref.current, {
          rotation: 2.5,
          transformOrigin: "0% 100%",
          duration: 5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        })
      })
    },
    { scope: ref }
  )

  return (
    <div
      className={cn("pointer-events-none absolute", className)}
      aria-hidden="true"
    >
      <svg ref={ref} viewBox="0 0 320 220" className="w-full overflow-visible">
        <g fill="none" stroke="#C9A24A" strokeLinecap="round">
          {BRANCHES.map(([d, width]) => (
            <path key={d} className="branch" d={d} strokeWidth={width} />
          ))}
        </g>
        {BUDS.map(([x, y, r]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path
              className="bloom"
              d="M0 0C-3.5-3-3.5-8 0-10C3.5-8 3.5-3 0 0z"
              fill="#F3DC98"
              stroke="#C9A24A"
              strokeWidth=".6"
            />
          </g>
        ))}
        {FLOWERS.map(([x, y, s, r]) => (
          <g
            key={`${x}-${y}`}
            transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}
          >
            <g className="bloom">
              {[0, 72, 144, 216, 288].map((angle) => (
                <ellipse
                  key={angle}
                  cy="-7"
                  rx="5.6"
                  ry="6.6"
                  transform={`rotate(${angle})`}
                  fill="#F3DC98"
                  stroke="#C9A24A"
                  strokeWidth=".6"
                />
              ))}
              <path
                d="M0 0V-5M0 0L4.8-1.5M0 0L3 4M0 0L-3 4M0 0L-4.8-1.5"
                stroke="#A8802F"
                strokeWidth=".6"
                strokeLinecap="round"
              />
              <circle r="2.2" fill="#A8802F" />
            </g>
          </g>
        ))}
      </svg>
    </div>
  )
}

export function Divider({
  hy = false,
  className,
}: {
  hy?: boolean
  className?: string
}) {
  const line = "h-px w-[clamp(44px,8vw,96px)] from-transparent to-gold"
  return (
    <div
      className={cn("flex items-center justify-center gap-3.5", className)}
      aria-hidden="true"
    >
      <span className={cn(line, "bg-linear-to-r")} />
      {hy ? (
        <Hy className="text-lg text-gold" />
      ) : (
        <span className="size-[7px] rotate-45 bg-gold" />
      )}
      <span className={cn(line, "bg-linear-to-l")} />
    </div>
  )
}

/** Tiêu đề thư pháp hiện ra như đang được viết. */
export function InkTitle({
  children,
  className,
}: {
  children: string
  className?: string
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(
        ref.current,
        { "--ink": "0%" },
        {
          "--ink": "130%",
          duration: 1.9,
          ease: "power1.inOut",
          scrollTrigger: { trigger: ref.current, start: "top 86%" },
        }
      )
    })
  })
  return (
    <h2
      ref={ref}
      className={cn(
        "ink px-[0.15em] py-[0.1em] font-script text-[clamp(50px,6.4vw,84px)] leading-[1.15] text-balance text-wine",
        className
      )}
    >
      {children}
    </h2>
  )
}

export function SectionHead({
  eyebrow,
  title,
  sub,
  dark = false,
  divider = false,
}: {
  eyebrow: string
  title: string
  sub?: string
  dark?: boolean
  divider?: boolean
}) {
  return (
    <div className="mx-auto mb-[clamp(48px,6vw,76px)] flex max-w-[720px] flex-col items-center gap-2.5 text-center">
      {dark && <img src={cloud} alt="" className="w-[92px]" />}
      <span className={cn("eyebrow", dark ? "text-gold-mid" : "text-gold-ink")}>
        {eyebrow}
      </span>
      <InkTitle className={dark ? "text-gold-light" : undefined}>
        {title}
      </InkTitle>
      {sub && (
        <p
          className={cn(
            "max-w-[560px] text-[clamp(19px,1.6vw,21px)] leading-relaxed text-pretty italic",
            dark ? "text-[#EADDC6]" : "text-bark-soft"
          )}
        >
          {sub}
        </p>
      )}
      {divider && <Divider hy className="mt-2" />}
    </div>
  )
}

const TONES = {
  cream: "bg-cream text-bark",
  paper: "bg-paper text-bark",
  dark: "bg-[radial-gradient(110%_80%_at_50%_0%,#7E1424_0%,#5A0A14_55%,#43070F_100%)] text-[#F7EBD3]",
}

export function Section({
  id,
  tone,
  backdrop,
  children,
  className,
}: {
  id: string
  tone: keyof typeof TONES
  /** Hoạ tiết bám theo mép màn hình, nằm sau nội dung. */
  backdrop?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative isolate overflow-clip px-[18px] py-[clamp(84px,10vw,136px)] sm:px-6",
        TONES[tone],
        className
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-0 -z-10",
          tone === "dark" ? "pattern-gold" : "pattern-wine"
        )}
        aria-hidden="true"
      />
      {backdrop}
      <div className="relative mx-auto max-w-[1180px]">{children}</div>
    </section>
  )
}

import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { useLenis } from "lenis/react"
import { AnimatePresence, motion } from "motion/react"
import { useEffect, useRef, useState } from "react"

import { gsap, MOTION_OK, useGSAP } from "~/lib/gsap"
import { photoAlt, photoProps, type PhotoName } from "~/lib/photos"
import { cn } from "~/lib/utils"

import { Section, SectionHead } from "./ornaments"

type Shot = { name: PhotoName; ratio: string; focus?: string }

/** Bốn cột trên máy tính, hai cột trên điện thoại. */
const COLUMNS: Shot[][] = [
  [
    { name: "garden-couple", ratio: "aspect-2/3" },
    { name: "hand-kiss", ratio: "aspect-4/5", focus: "40% 70%" },
  ],
  [
    { name: "studio-smile", ratio: "aspect-4/5", focus: "50% 75%" },
    { name: "veil", ratio: "aspect-2/3" },
  ],
  [
    { name: "bride", ratio: "aspect-3/4", focus: "50% 45%" },
    { name: "studio-couple", ratio: "aspect-2/3" },
  ],
  [
    { name: "vows", ratio: "aspect-2/3" },
    { name: "groom", ratio: "aspect-3/4", focus: "50% 40%" },
  ],
]
const ORDER = COLUMNS.flat().map((shot) => shot.name)

export function Gallery() {
  const grid = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<PhotoName | null>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // Cột chẵn và lẻ trôi ngược nhịp nhau tạo chiều sâu
        gsap.utils.toArray<HTMLElement>(".column").forEach((column, i) => {
          gsap.fromTo(
            column,
            { y: i % 2 ? 70 : 0 },
            {
              y: i % 2 ? -30 : 20,
              ease: "none",
              scrollTrigger: { trigger: grid.current, scrub: 0.8 },
            }
          )
        })
        gsap.utils.toArray<HTMLElement>(".shot").forEach((shot) => {
          gsap
            .timeline({ scrollTrigger: { trigger: shot, start: "top 92%" } })
            .fromTo(
              shot,
              { clipPath: "inset(100% 0% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.3,
                ease: "power3.inOut",
                clearProps: "clipPath",
              }
            )
            .from(
              shot.querySelector("img"),
              {
                scale: 1.4,
                duration: 1.8,
                ease: "power3.out",
                clearProps: "all",
              },
              0.1
            )
        })
      })
    },
    { scope: grid }
  )

  return (
    <Section id="gallery" tone="dark">
      <SectionHead
        dark
        eyebrow="Album ảnh cưới"
        title="Khoảnh khắc yêu thương"
        sub="Những khung hình lưu giữ hành trình của chúng mình."
      />
      <div
        ref={grid}
        className="grid grid-cols-2 items-start gap-[clamp(12px,2vw,24px)] md:grid-cols-4"
      >
        {COLUMNS.map((column, i) => (
          <div
            key={i}
            className="column flex flex-col gap-[clamp(12px,2vw,24px)]"
          >
            {column.map((shot) => (
              <button
                key={shot.name}
                type="button"
                onClick={() => setActive(shot.name)}
                aria-label={`Xem ảnh lớn: ${photoAlt[shot.name]}`}
                className="shot group relative cursor-zoom-in border border-gold-mid/40 bg-cream/5 p-1.5 transition-[border-color,box-shadow] duration-500 hover:border-gold-mid hover:shadow-[0_40px_60px_-30px_rgb(0_0_0/0.7)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light sm:p-2"
              >
                <span className={cn("block overflow-hidden", shot.ratio)}>
                  <img
                    {...photoProps(
                      shot.name,
                      "(min-width: 1180px) 270px, (min-width: 768px) 24vw, 46vw"
                    )}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-[1.2s] ease-silk group-hover:scale-[1.06]"
                    style={{ objectPosition: shot.focus }}
                  />
                </span>
              </button>
            ))}
          </div>
        ))}
      </div>
      <Lightbox active={active} onChange={setActive} />
    </Section>
  )
}

function Lightbox({
  active,
  onChange,
}: {
  active: PhotoName | null
  onChange: (name: PhotoName | null) => void
}) {
  return (
    <AnimatePresence>
      {active && <LightboxView active={active} onChange={onChange} />}
    </AnimatePresence>
  )
}

function LightboxView({
  active,
  onChange,
}: {
  active: PhotoName
  onChange: (name: PhotoName | null) => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [direction, setDirection] = useState(0)
  const lenis = useLenis()

  // <dialog> lo sẵn việc giữ tiêu điểm bàn phím và phím Esc
  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  useEffect(() => {
    lenis?.stop()
    return () => lenis?.start()
  }, [lenis])

  const go = (step: number) => {
    setDirection(step)
    const next = ORDER.indexOf(active) + step + ORDER.length
    onChange(ORDER[next % ORDER.length])
  }

  const arrow =
    "absolute top-1/2 z-10 grid size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-gold-mid/60 bg-wine-deep/70 text-gold-light backdrop-blur transition hover:bg-wine focus-visible:outline-2 focus-visible:outline-gold-light"

  return (
    <motion.dialog
      ref={dialog}
      aria-label="Album ảnh cưới"
      className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-[#1C0307]/94 text-cream backdrop:bg-transparent"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onCancel={(e) => {
        e.preventDefault()
        onChange(null)
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1)
        if (e.key === "ArrowLeft") go(-1)
      }}
    >
      <div
        className="absolute inset-0 grid place-items-center overflow-hidden"
        onClick={(e) => e.target === e.currentTarget && onChange(null)}
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.img
            key={active}
            {...photoProps(active, "(min-aspect-ratio: 2/3) 60vh, 92vw")}
            draggable={false}
            custom={direction}
            variants={{
              enter: (d: number) => ({ x: d * 260, opacity: 0, rotate: d * 4 }),
              center: { x: 0, opacity: 1, rotate: 0, scale: 1 },
              leave: (d: number) => ({
                x: d * -260,
                opacity: 0,
                rotate: d * -4,
              }),
            }}
            initial="enter"
            animate="center"
            exit="leave"
            transition={{ type: "spring", stiffness: 210, damping: 28 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.7}
            onDragEnd={(_, { offset, velocity }) => {
              const swipe = offset.x + velocity.x * 0.2
              if (swipe < -90) go(1)
              else if (swipe > 90) go(-1)
            }}
            className="h-auto max-h-[86svh] w-auto max-w-[92vw] cursor-grab touch-pan-y border border-gold-mid/50 object-contain p-1.5 active:cursor-grabbing"
          />
        </AnimatePresence>
      </div>
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Ảnh trước"
        className={cn(arrow, "left-3 sm:left-8")}
      >
        <ChevronLeft />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Ảnh sau"
        className={cn(arrow, "right-3 sm:right-8")}
      >
        <ChevronRight />
      </button>
      <button
        type="button"
        onClick={() => onChange(null)}
        aria-label="Đóng"
        className={cn(arrow, "top-4 right-4 translate-y-0 sm:right-8")}
      >
        <X />
      </button>
      <p className="absolute inset-x-0 bottom-3 text-center font-ui text-xs tracking-[0.2em] text-gold-mid tabular-nums">
        {ORDER.indexOf(active) + 1} / {ORDER.length}
      </p>
    </motion.dialog>
  )
}

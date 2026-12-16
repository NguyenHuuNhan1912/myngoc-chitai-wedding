import { AnimatePresence, motion } from "motion/react"
import { Fragment, useEffect, useState } from "react"

import { wedding } from "~/lib/wedding"

import { Blossom, Section, SectionHead } from "./ornaments"
import { Reveal } from "./reveal"

const TARGET = new Date(wedding.start).getTime()

export function Countdown() {
  // null khi render phía server để tránh lệch giờ giữa server và máy khách
  const [left, setLeft] = useState<number | null>(null)

  useEffect(() => {
    const tick = () => setLeft(Math.max(0, TARGET - Date.now()))
    tick()
    const timer = setInterval(tick, 1000)
    return () => clearInterval(timer)
  }, [])

  const seconds = left === null ? null : Math.floor(left / 1000)
  const units = [
    ["Ngày", seconds && Math.floor(seconds / 86400)],
    ["Giờ", seconds && Math.floor(seconds / 3600) % 24],
    ["Phút", seconds && Math.floor(seconds / 60) % 60],
    ["Giây", seconds && seconds % 60],
  ] as const

  return (
    <Section
      id="countdown"
      tone="dark"
      backdrop={
        <>
          <Blossom className="bottom-0 left-0 -z-10 w-[clamp(110px,22vw,320px)] opacity-50" />
          <Blossom className="top-0 right-0 -z-10 w-[clamp(130px,22vw,320px)] -scale-100 opacity-50" />
        </>
      }
    >
      <SectionHead dark eyebrow="Đếm ngược" title="Đến ngày chung đôi" />
      <Reveal>
        <div
          role="timer"
          aria-label="Thời gian còn lại đến lễ cưới"
          className="flex items-center justify-center gap-[clamp(10px,2.4vw,28px)]"
        >
          {units.map(([label, value], i) => (
            <Fragment key={label}>
              {i > 0 && (
                <span
                  className="hidden size-[7px] rotate-45 bg-gold sm:block"
                  aria-hidden="true"
                />
              )}
              <div className="relative flex aspect-4/5 w-[clamp(72px,15vw,168px)] flex-col items-center justify-center gap-[clamp(6px,1.2vw,12px)] border border-gold-mid/50 bg-cream/4 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] before:absolute before:inset-1.5 before:border before:border-gold-mid/20">
                <Digits value={value} />
                <span className="eyebrow text-[clamp(10px,1.2vw,12px)] text-gold-mid">
                  {label}
                </span>
              </div>
            </Fragment>
          ))}
        </div>
      </Reveal>
      {left === 0 && (
        <p className="mt-6 text-center font-script text-[40px] text-gold-light">
          Hôm nay là ngày vui của chúng mình!
        </p>
      )}
      <Reveal delay={0.15}>
        <p className="mt-[clamp(36px,4vw,52px)] text-center text-[clamp(19px,1.8vw,22px)] text-balance text-[#EADDC6] italic">
          <strong className="font-display font-semibold text-gold-light not-italic lining-nums">
            {wedding.weekday}, {wedding.date}
          </strong>{" "}
          · {wedding.time} sáng · {wedding.venue}, {wedding.address}
        </p>
      </Reveal>
    </Section>
  )
}

function Digits({ value }: { value: number | null }) {
  const text = value === null ? "--" : String(value).padStart(2, "0")
  return (
    <span className="relative flex overflow-hidden font-display text-[clamp(34px,6.6vw,84px)] leading-[1.15] font-medium text-gold-light lining-nums tabular-nums">
      {[...text].map((digit, i) => (
        <span key={i} className="relative inline-grid">
          <AnimatePresence initial={false}>
            <motion.span
              key={digit}
              className="[grid-area:1/1]"
              initial={{ y: "-90%", opacity: 0, filter: "blur(4px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: "90%", opacity: 0, filter: "blur(4px)" }}
              transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {digit}
            </motion.span>
          </AnimatePresence>
        </span>
      ))}
    </span>
  )
}

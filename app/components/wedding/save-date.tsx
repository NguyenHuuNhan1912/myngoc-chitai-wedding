import { CalendarDays, CalendarPlus, Download } from "lucide-react"
import { useRef } from "react"

import { gsap, MOTION_OK, useGSAP } from "~/lib/gsap"
import { cn } from "~/lib/utils"
import { links, wedding } from "~/lib/wedding"

import { PillLink } from "./button"
import { Hy, InkTitle, Section } from "./ornaments"
import { Reveal } from "./reveal"

const WEEKDAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"]
const WEDDING_DAY = 19
// Ngày 1/12/2026 là Thứ Ba: chừa một ô trống đầu tháng
const LEADING_BLANKS = 1
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1)

export function SaveDate() {
  return (
    <Section id="calendar" tone="paper">
      <div className="grid items-center gap-[clamp(48px,6vw,96px)] lg:grid-cols-2">
        <CalendarCard />
        <Reveal
          from="right"
          className="flex flex-col items-center gap-3 text-center lg:items-start lg:text-left"
        >
          <span className="eyebrow text-gold-ink">Thêm vào lịch</span>
          <InkTitle className="lg:-ml-[0.15em]">Lưu lại ngày vui</InkTitle>
          <p className="max-w-[560px] text-[clamp(19px,1.6vw,21px)] leading-relaxed text-pretty text-bark-soft italic">
            Thêm lịch cưới vào điện thoại hoặc máy tính để không bỏ lỡ khoảnh
            khắc trọng đại của chúng mình.
          </p>
          <div className="mt-3.5 flex flex-wrap justify-center gap-3 lg:justify-start">
            <PillLink
              tone="wine"
              href={links.google}
              target="_blank"
              rel="noopener"
            >
              <CalendarPlus aria-hidden="true" />
              Google Calendar
            </PillLink>
            <PillLink
              tone="ghost"
              href={links.ics}
              download="thiep-cuoi-my-ngoc-chi-tai.ics"
            >
              <Download aria-hidden="true" />
              Apple / iPhone (.ics)
            </PillLink>
            <PillLink
              tone="ghost"
              href={links.outlook}
              target="_blank"
              rel="noopener"
            >
              <CalendarDays aria-hidden="true" />
              Outlook
            </PillLink>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

/** Tờ lịch lật xuống, các ngày hiện dần rồi trái tim được vẽ quanh ngày 19. */
function CalendarCard() {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: ref.current, start: "top 78%" },
          })
          .from(ref.current, {
            rotationX: -75,
            autoAlpha: 0,
            transformPerspective: 1100,
            transformOrigin: "50% 0%",
            duration: 1.3,
            ease: "back.out(1.3)",
          })
          .from(
            ".day",
            { scale: 0.4, autoAlpha: 0, duration: 0.5, stagger: 0.022 },
            0.45
          )
          .from(".heart", {
            drawSVG: "0%",
            duration: 1.3,
            ease: "power2.inOut",
          })
          .from(
            ".heart-fill",
            {
              scale: 0,
              transformOrigin: "50% 50%",
              duration: 0.7,
              ease: "back.out(2.2)",
            },
            "-=0.35"
          )
      })
    },
    { scope: ref }
  )

  const ring =
    "absolute -top-3 h-7 w-2.5 rounded-md bg-linear-to-b from-gold-mid to-[#9C7426] shadow-[0_2px_4px_rgb(0_0_0/0.2)]"

  return (
    <div
      ref={ref}
      className="relative w-full max-w-[440px] justify-self-center border border-gold/60 bg-cream px-6 pt-8 pb-7 shadow-[0_40px_70px_-40px_rgb(74_8_16/0.5)] before:pointer-events-none before:absolute before:inset-[7px] before:border before:border-gold/30 sm:px-8"
    >
      <span className={cn(ring, "left-[28%]")} aria-hidden="true" />
      <span className={cn(ring, "right-[28%]")} aria-hidden="true" />
      <div className="mb-3.5 flex items-baseline justify-between border-b border-gold/55 pb-3.5">
        <span className="font-display text-[32px] font-semibold text-wine lining-nums">
          Tháng 12
        </span>
        <span className="eyebrow text-gold-ink">2026</span>
      </div>
      <div
        className="grid grid-cols-7 gap-1.5 text-center"
        role="img"
        aria-label="Lịch tháng 12 năm 2026, ngày cưới là Thứ Bảy ngày 19"
      >
        {WEEKDAYS.map((name) => (
          <span
            key={name}
            className={cn(
              "pt-1 pb-2 font-ui text-[11px] font-semibold tracking-wider",
              name === "CN" ? "text-[#9E1B2C]" : "text-bark-soft"
            )}
          >
            {name}
          </span>
        ))}
        {Array.from({ length: LEADING_BLANKS }, (_, i) => (
          <span key={i} />
        ))}
        {DAYS.map((day) => {
          const sunday = (day + LEADING_BLANKS) % 7 === 0
          const wed = day === WEDDING_DAY
          return (
            <span
              key={day}
              className={cn(
                "relative grid aspect-square place-items-center font-display text-base lining-nums",
                sunday && "text-[#9E1B2C]",
                wed && "z-10 font-bold text-cream"
              )}
            >
              {wed && (
                <svg
                  viewBox="0 0 48 44"
                  className="absolute -inset-[22%] size-[144%] overflow-visible"
                  aria-hidden="true"
                >
                  <path
                    className="heart-fill"
                    d="M24 40C10 30 5 22 5 14.500A9.500 9.500 0 0 1 24 11A9.500 9.500 0 0 1 43 14.500C43 22 38 30 24 40Z"
                    fill="#7A1220"
                  />
                  <path
                    className="heart"
                    d="M24 44C7 32 1 23 1 14A13 13 0 0 1 24 5.500A13 13 0 0 1 47 14C47 23 41 32 24 44Z"
                    fill="none"
                    stroke="#C9A24A"
                    strokeWidth="1.3"
                  />
                </svg>
              )}
              <span className={cn("day relative", wed && "-mt-1")}>{day}</span>
            </span>
          )
        })}
      </div>
      <div className="mt-5 flex items-center justify-center gap-2.5 border-t border-dashed border-wine/20 pt-3.5 text-lg text-bark-soft italic">
        <Hy className="text-base text-wine" />
        {wedding.weekday} · {wedding.time} · {wedding.venue}
      </div>
    </div>
  )
}

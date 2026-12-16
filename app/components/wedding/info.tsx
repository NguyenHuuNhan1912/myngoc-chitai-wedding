import { Wine, HandHeart, Heart, MapPin, Gem } from "lucide-react"
import { useRef } from "react"

import { gsap, MOTION_OK, useGSAP } from "~/lib/gsap"
import { photoProps, type PhotoName } from "~/lib/photos"
import { cn } from "~/lib/utils"
import { links, timeline, wedding, type TimelineItem } from "~/lib/wedding"

import { PillLink } from "./button"
import { Divider, Hy, Section, SectionHead } from "./ornaments"
import { Reveal } from "./reveal"

export function Info() {
  return (
    <Section id="info" tone="cream">
      <SectionHead
        eyebrow="Thông tin lễ cưới"
        title="Lễ Vu Quy"
        sub="Trân trọng báo tin Lễ Vu Quy của con chúng tôi"
        divider
      />
      <Families />
      <Portraits />
      <Events />
      <Schedule />
    </Section>
  )
}

function Families() {
  return (
    <div className="mx-auto grid max-w-[940px] items-center gap-7 text-center md:grid-cols-[1fr_auto_1fr] md:gap-[clamp(24px,5vw,72px)]">
      <Reveal from="left" className="md:text-right">
        <Family {...wedding.brideFamily} />
      </Reveal>
      <Reveal from="zoom" className="justify-self-center">
        <div className="grid size-20 place-items-center rounded-full bg-[radial-gradient(circle_at_34%_30%,#A3192E,#6A0E1B_70%)] text-[38px] text-gold-light shadow-[0_0_0_6px_var(--color-cream),0_0_0_7px_rgb(201_162_74/0.8),0_18px_30px_-12px_rgb(74_8_16/0.6)] md:size-24 md:text-[44px]">
          <Hy />
        </div>
      </Reveal>
      <Reveal from="right" className="md:text-left">
        <Family {...wedding.groomFamily} />
      </Reveal>
    </div>
  )
}

function Family({
  label,
  father,
  mother,
  address,
}: {
  label: string
  father: string
  mother: string
  address: readonly string[]
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className="eyebrow text-gold-ink">{label}</span>
      <p className="font-display text-[clamp(19px,1.8vw,22px)] leading-relaxed font-semibold text-wine">
        {father}
        <br />
        {mother}
      </p>
      <p className="text-[19px] leading-normal text-bark-soft italic">
        {address.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
    </div>
  )
}

function Portraits() {
  return (
    <div className="relative mx-auto mt-[clamp(64px,8vw,104px)] grid max-w-[860px] gap-14 sm:grid-cols-2 sm:gap-[clamp(40px,9vw,120px)]">
      <Portrait photo="bride" role="Cô dâu" person={wedding.bride} />
      <span
        className="pointer-events-none absolute top-[38%] left-1/2 hidden -translate-x-1/2 font-script text-[72px] leading-none text-[#B8892F] sm:block"
        aria-hidden="true"
      >
        &
      </span>
      <Portrait
        photo="groom"
        role="Chú rể"
        person={wedding.groom}
        className="sm:mt-20"
      />
    </div>
  )
}

/** Chân dung trong khung vòm: ảnh mở dần từ dưới lên và trôi nhẹ khi cuộn. */
function Portrait({
  photo,
  role,
  person,
  className,
}: {
  photo: PhotoName
  role: string
  person: { full: string; rank: string }
  className?: string
}) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: ref.current, start: "top 78%" },
          })
          .from(".frame-line", {
            drawSVG: "50% 50%",
            duration: 1.8,
            ease: "power2.inOut",
          })
          .fromTo(
            ".frame-photo",
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.5,
              ease: "power3.inOut",
            },
            0.15
          )
          .from(
            "figcaption > *",
            { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.12 },
            0.9
          )
        gsap.fromTo(
          "img",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: { trigger: ref.current, scrub: true },
          }
        )
      })
    },
    { scope: ref }
  )

  return (
    <figure
      ref={ref}
      className={cn(
        "mx-auto flex w-full max-w-[320px] flex-col items-center gap-6 text-center",
        className
      )}
    >
      <div className="relative aspect-3/4 w-full">
        <div className="frame-photo absolute inset-3.5">
          <div className="size-full overflow-hidden arch bg-paper">
            <img
              {...photoProps(photo, "320px")}
              loading="lazy"
              className="size-full scale-[1.75] object-cover object-[50%_0%]"
              style={{ transformOrigin: "50% 42%" }}
            />
          </div>
        </div>
        <svg
          viewBox="0 0 300 400"
          className="absolute inset-0 size-full overflow-visible"
          fill="none"
          stroke="#C9A24A"
          aria-hidden="true"
        >
          <path
            className="frame-line"
            d="M1 399V150A149 149 0 0 1 299 150V399Z"
            strokeWidth="1.2"
          />
        </svg>
      </div>
      <figcaption className="flex flex-col items-center gap-1">
        <span className="eyebrow text-gold-ink">{person.rank}</span>
        <span className="font-script text-[clamp(38px,9.6vw,50px)] leading-[1.2] whitespace-nowrap text-wine">
          {person.full}
        </span>
        <span className="font-ui text-[13px] tracking-[0.24em] text-bark-soft uppercase">
          {role}
        </span>
      </figcaption>
    </figure>
  )
}

function Events() {
  return (
    <div className="mx-auto mt-[clamp(64px,8vw,104px)] grid max-w-[980px] gap-7 md:grid-cols-2">
      <Reveal from="left">
        <EventCard icon={<Gem />} eyebrow="Hôn lễ" title="Lễ Vu Quy">
          <span className="my-1 h-px w-12 bg-gold" />
          <p>
            <strong>{wedding.weekday}</strong> · {wedding.date}
          </p>
          <p className="italic opacity-80">{wedding.lunar}</p>
          <p>
            Hôn lễ được cử hành tại <strong>{wedding.venue}</strong>
          </p>
        </EventCard>
      </Reveal>
      <Reveal from="right">
        <EventCard
          dark
          icon={<Wine />}
          eyebrow="Tiệc rượu"
          title="Tiệc Chung Vui"
        >
          <span className="font-display text-[56px] leading-none font-semibold text-gold-light lining-nums">
            {wedding.time}
          </span>
          <p>
            <strong>{wedding.weekday}</strong> · {wedding.date}
          </p>
          <p className="text-balance text-[#EADDC6] italic">
            {wedding.venue} · {wedding.address}
          </p>
          <PillLink
            tone="gold"
            href={links.map}
            target="_blank"
            rel="noopener"
            className="mt-2.5"
          >
            <MapPin aria-hidden="true" />
            Xem bản đồ
          </PillLink>
        </EventCard>
      </Reveal>
    </div>
  )
}

function EventCard({
  icon,
  eyebrow,
  title,
  dark = false,
  children,
}: {
  icon: React.ReactNode
  eyebrow: string
  title: string
  dark?: boolean
  children: React.ReactNode
}) {
  return (
    <article
      className={cn(
        "relative flex h-full flex-col items-center justify-center gap-3 border px-9 pt-12 pb-11 text-center text-[19px] leading-normal transition duration-500 ease-silk before:pointer-events-none before:absolute before:inset-2 before:border hover:-translate-y-2 hover:shadow-[0_34px_60px_-34px_rgb(74_8_16/0.55)]",
        dark
          ? "border-gold-mid/60 bg-[radial-gradient(120%_100%_at_50%_0%,#86182A,#5A0A14)] text-[#F7EBD3] before:border-gold-mid/30"
          : "border-gold/55 bg-ivory before:border-gold/30"
      )}
    >
      <span
        className={cn(
          "mb-1 grid size-16 place-items-center rounded-full border border-gold/70 [&_svg]:size-7 [&_svg]:stroke-[1.3]",
          dark ? "text-gold-light" : "text-wine"
        )}
        aria-hidden="true"
      >
        {icon}
      </span>
      <span className={cn("eyebrow", dark ? "text-gold-mid" : "text-gold-ink")}>
        {eyebrow}
      </span>
      <h3
        className={cn(
          "font-display text-3xl font-semibold",
          dark ? "text-gold-light" : "text-wine"
        )}
      >
        {title}
      </h3>
      {children}
    </article>
  )
}

const ICONS: Record<TimelineItem["icon"], React.ReactNode> = {
  welcome: <HandHeart />,
  hy: <Hy className="size-7" />,
  toast: <Wine />,
  heart: <Heart />,
}

/** Lịch trình: sợi chỉ vàng chạy theo tay cuộn, mốc nào tới thì sáng lên. */
function Schedule() {
  const ref = useRef<HTMLOListElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(".thread", {
          "--grow": 0,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.6,
          },
        })
        gsap.utils.toArray<HTMLElement>("li").forEach((item, i) => {
          gsap
            .timeline({
              delay: matchMedia("(min-width: 861px)").matches ? i * 0.18 : 0,
              scrollTrigger: { trigger: item, start: "top 80%" },
            })
            .from(item.querySelector(".dot"), {
              scale: 0,
              duration: 0.9,
              ease: "back.out(1.9)",
            })
            .from(
              item.querySelector(".text"),
              { y: 24, autoAlpha: 0, duration: 0.8, ease: "power3.out" },
              0.2
            )
        })
      })
    },
    { scope: ref }
  )

  return (
    <div className="mt-[clamp(72px,8vw,104px)]">
      <Reveal className="mb-11 flex flex-col items-center gap-2 text-center">
        <span className="eyebrow text-gold-ink">Lịch trình</span>
        <h3 className="font-display text-[clamp(26px,3vw,34px)] font-medium text-balance text-wine">
          Các mốc thời gian trong ngày
        </h3>
        <Divider className="mt-1" />
      </Reveal>
      <ol
        ref={ref}
        className="relative mx-auto grid max-w-[520px] gap-9 min-[861px]:max-w-none min-[861px]:grid-cols-4 min-[861px]:gap-6"
      >
        <span
          className="thread absolute top-2 bottom-10 left-9 w-px origin-top scale-y-(--grow) bg-gold [--grow:1] min-[861px]:top-9 min-[861px]:right-[12.5%] min-[861px]:bottom-auto min-[861px]:left-[12.5%] min-[861px]:h-px min-[861px]:w-auto min-[861px]:origin-left min-[861px]:scale-x-(--grow) min-[861px]:scale-y-100"
          aria-hidden="true"
        />
        {timeline.map((item) => (
          <li
            key={item.name}
            className="group relative grid grid-cols-[72px_1fr] items-center gap-x-5 min-[861px]:flex min-[861px]:flex-col min-[861px]:gap-4 min-[861px]:text-center"
          >
            <span
              className={cn(
                "dot grid size-[72px] place-items-center rounded-full border border-gold shadow-[0_0_0_8px_var(--color-cream)] [&_svg]:size-7 [&_svg]:stroke-[1.4] [&_svg[viewBox='0_0_100_96']]:stroke-[6.5]",
                item.highlight
                  ? "border-wine bg-wine text-gold-light"
                  : "bg-cream text-wine"
              )}
              aria-hidden="true"
            >
              {ICONS[item.icon]}
            </span>
            <div className="text flex flex-col gap-1 min-[861px]:items-center">
              {item.time && (
                <span className="font-display text-[28px] leading-tight font-semibold text-wine lining-nums">
                  {item.time}
                </span>
              )}
              <span className="font-ui text-[13px] font-semibold tracking-[0.2em] uppercase">
                {item.name}
              </span>
              <span className="max-w-[250px] text-lg leading-normal text-pretty text-bark-soft max-[860px]:max-w-none">
                {item.desc}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

import { useRef } from "react"

import { gsap, MOTION_OK, SplitText, useGSAP } from "~/lib/gsap"
import { cn } from "~/lib/utils"
import { chapters, coupleName, letter } from "~/lib/wedding"

import { Hy, Section, SectionHead } from "./ornaments"
import { Reveal } from "./reveal"

export function Story() {
  return (
    <Section id="story" tone="cream">
      <SectionHead eyebrow="Lời ngỏ" title="Chuyện của chúng mình" divider />
      <div className="grid items-center gap-[clamp(56px,6vw,88px)] lg:grid-cols-2">
        <Reveal from="left">
          <Letter />
        </Reveal>
        <Chapters />
      </div>
    </Section>
  )
}

/** Lá thư: từng dòng chữ đậm dần lên theo nhịp đọc. */
function Letter() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const split = SplitText.create(".letter-text", {
          type: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              opacity: 0.12,
              y: 8,
              duration: 0.6,
              stagger: 0.4,
              ease: "none",
              scrollTrigger: {
                trigger: ref.current,
                start: "top 68%",
                end: "bottom 78%",
                scrub: 0.6,
              },
            }),
        })
        gsap.from(".stamp", {
          scale: 2.6,
          rotation: 40,
          autoAlpha: 0,
          duration: 0.7,
          delay: 0.5,
          ease: "power4.in",
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
        })
        return () => split.revert()
      })
    },
    { scope: ref }
  )

  return (
    <article
      ref={ref}
      className="relative bg-paper pattern-wine px-[clamp(28px,4.5vw,56px)] py-[clamp(40px,5vw,60px)] shadow-[0_34px_70px_-34px_rgb(74_8_16/0.45),inset_0_0_0_1px_rgb(201_162_74/0.55)] before:pointer-events-none before:absolute before:inset-2.5 before:border before:border-gold/35"
    >
      <span
        className="stamp absolute -top-9 right-5 grid size-[68px] place-items-center rounded-[50%_46%_53%_48%] bg-[radial-gradient(circle_at_34%_30%,#B32539,#6A0E1B_72%)] text-[34px] text-gold-light shadow-[0_8px_16px_rgb(74_8_16/0.4),inset_0_0_0_4px_rgb(0_0_0/0.14),inset_0_0_0_6px_rgb(230_199_122/0.35)] sm:-top-7 sm:right-8 sm:size-[76px]"
        aria-hidden="true"
      >
        <Hy />
      </span>
      <p className="mb-4 font-script text-[clamp(32px,3.6vw,42px)] leading-tight text-wine">
        Gửi những người thân yêu,
      </p>
      {letter.map((paragraph) => (
        <p
          key={paragraph}
          className="letter-text mb-4 text-xl leading-[1.7] font-medium"
        >
          {paragraph}
        </p>
      ))}
      <div className="mt-6 flex flex-col items-end">
        <p className="text-[19px] text-bark-soft italic">Thương mến,</p>
        <p className="font-script text-[clamp(32px,8.2vw,48px)] leading-tight whitespace-nowrap text-wine">
          {coupleName}
        </p>
      </div>
    </article>
  )
}

function Chapters() {
  const ref = useRef<HTMLOListElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(".thread", {
          scaleY: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 72%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        })
        gsap.utils.toArray<HTMLElement>("li").forEach((item) => {
          gsap
            .timeline({ scrollTrigger: { trigger: item, start: "top 80%" } })
            .from(item.firstElementChild, {
              scale: 0,
              rotation: -60,
              duration: 0.9,
              ease: "back.out(1.8)",
            })
            .from(
              item.lastElementChild!.children,
              {
                x: 40,
                autoAlpha: 0,
                duration: 0.9,
                stagger: 0.1,
                ease: "power3.out",
              },
              0.15
            )
        })
      })
    },
    { scope: ref }
  )

  return (
    <ol ref={ref} className="relative flex flex-col gap-11">
      <span
        className="thread absolute top-3 bottom-3 left-8 w-px origin-top bg-linear-to-b from-gold via-gold to-transparent"
        aria-hidden="true"
      />
      {chapters.map((chapter) => {
        const last = chapter.mark === "hy"
        return (
          <li
            key={chapter.title}
            className="relative grid grid-cols-[64px_1fr] items-start gap-6"
          >
            <span
              className={cn(
                "grid size-16 place-items-center rounded-full border font-script text-3xl shadow-[0_0_0_8px_var(--color-cream)]",
                last
                  ? "border-wine bg-wine text-gold-light"
                  : "border-gold bg-cream text-wine"
              )}
              aria-hidden="true"
            >
              {last ? <Hy /> : chapter.mark}
            </span>
            <div>
              {chapter.when && (
                <span className="eyebrow text-gold-ink">{chapter.when}</span>
              )}
              <h3 className="mt-1 mb-2 font-display text-[clamp(24px,2.4vw,28px)] font-semibold text-wine">
                {chapter.title}
              </h3>
              <p className="text-[19px] leading-relaxed text-pretty text-bark-soft">
                {chapter.text}
              </p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

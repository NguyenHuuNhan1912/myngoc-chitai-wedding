import { useRef } from "react"

import cloud from "~/assets/ornaments/cloud.svg"
import corner from "~/assets/ornaments/corner.svg"
import { burst } from "~/lib/confetti"
import { gsap, MOTION_OK, SplitText, useGSAP } from "~/lib/gsap"
import { photoProps } from "~/lib/photos"
import { cn } from "~/lib/utils"
import { coupleName, wedding } from "~/lib/wedding"

import { Blossom, Divider, Hy } from "./ornaments"
import { Petals } from "./petals"

export type Stage = "sealed" | "opening" | "open"

const CORNERS = [
  "-top-[3px] -left-[3px]",
  "-top-[3px] -right-[3px] -scale-x-100",
  "-bottom-[3px] -left-[3px] -scale-y-100",
  "-right-[3px] -bottom-[3px] -scale-100",
]

export function Cover({
  stage,
  onBreakSeal,
  onOpened,
}: {
  stage: Stage
  onBreakSeal: () => void
  onOpened: () => void
}) {
  const root = useRef<HTMLElement>(null)
  const idle = useRef<gsap.core.Animation[]>([])
  const sealed = stage === "sealed"

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.from(".gate-float", {
          y: 70,
          autoAlpha: 0,
          scale: 0.92,
          duration: 1.5,
          ease: "power3.out",
        })
        gsap.from(".seal", {
          scale: 2.4,
          autoAlpha: 0,
          duration: 0.8,
          delay: 0.9,
          ease: "power4.in",
        })
        idle.current = [
          gsap.to(".gate-tilt", {
            y: -9,
            duration: 2.6,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }),
          gsap.to(".seal-art", {
            scale: 1.05,
            duration: 1.1,
            delay: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }),
        ]
      })

      // Máy tính: tấm thiệp nghiêng nhẹ theo con trỏ
      mm.add(`(hover: hover) and ${MOTION_OK}`, () => {
        const turnX = gsap.quickTo(".gate-tilt", "rotationX", { duration: 0.9 })
        const turnY = gsap.quickTo(".gate-tilt", "rotationY", { duration: 0.9 })
        const el = root.current!
        const move = (e: PointerEvent) => {
          turnY((e.clientX / innerWidth - 0.5) * 9)
          turnX((0.5 - e.clientY / innerHeight) * 7)
        }
        el.addEventListener("pointermove", move)
        return () => el.removeEventListener("pointermove", move)
      })
    },
    { scope: root }
  )

  const open = contextSafe(() => {
    if (!sealed) return
    onBreakSeal()
    idle.current.forEach((animation) => animation.kill())

    if (!matchMedia(MOTION_OK).matches) {
      gsap.set(".gate-cover", { autoAlpha: 0 })
      onOpened()
      return
    }

    const wide = matchMedia("(min-width: 1180px)").matches
    const seal = root.current!.querySelector(".seal")!.getBoundingClientRect()
    const burstAtSeal = () =>
      void burst(
        (seal.left + seal.width / 2) / innerWidth,
        (seal.top + seal.height / 2) / innerHeight
      )
    const names = SplitText.create(".invite-names", { type: "words" })

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

    // 1. Nhấn con dấu: dấu nhấc lên, xoay tròn mỗi lúc một nhanh rồi tan vào ánh vàng
    tl.to(".gate-tilt", { y: 0, duration: 0.4 }, 0)
      .to(".gate-hint", { autoAlpha: 0, duration: 0.3 }, 0)
      .set(".seal-halo", { autoAlpha: 0 }, 0)
      .to(".seal-art", { scale: 0.9, duration: 0.16, ease: "power2.in" }, 0)
      .addLabel("spin")
      .to(
        ".seal-art",
        { rotation: 900, duration: 1.3, ease: "power2.in" },
        "spin"
      )
      .to(
        ".seal-art",
        { scale: 1.3, duration: 0.7, ease: "power2.out" },
        "spin"
      )
      .to(
        ".seal-art",
        { scale: 0, autoAlpha: 0, duration: 0.6, ease: "power2.in" },
        "spin+=0.7"
      )
      .addLabel("vanish", "spin+=1.15")
      .call(burstAtSeal, [], "vanish")
      .fromTo(
        ".seal-wave",
        { scale: 0.2, autoAlpha: 1 },
        { scale: 5, autoAlpha: 0, duration: 1.3 },
        "vanish"
      )

    // 2. Ruy băng tuột ra, hai cánh thiệp mở
    tl.to(
      ".ribbon-half",
      { scaleX: 0, duration: 0.75, ease: "power3.inOut" },
      "vanish"
    )
      .addLabel("doors", "vanish+=0.5")
      .to(
        ".door-l",
        { rotationY: -158, duration: 2.1, ease: "power2.inOut" },
        "doors"
      )
      .to(
        ".door-r",
        { rotationY: 158, duration: 2.1, ease: "power2.inOut" },
        "doors"
      )
      .fromTo(
        ".gate-glow",
        { autoAlpha: 0, scale: 0.6 },
        { autoAlpha: 1, scale: 1, duration: 1.8 },
        "doors+=0.2"
      )

    // 3. Ảnh và thông tin lễ hiện ra
    tl.fromTo(
      ".invite-photo",
      { scale: 1.35 },
      { scale: 1, duration: 2.8 },
      "doors"
    )
      .fromTo(
        ".invite-mark",
        { scale: 0, rotation: -90 },
        { scale: 1, rotation: 0, duration: 1.1, ease: "back.out(1.8)" },
        "doors+=1.1"
      )
      .from(
        names.words,
        {
          yPercent: 60,
          autoAlpha: 0,
          filter: "blur(8px)",
          duration: 1.2,
          stagger: 0.12,
        },
        "doors+=1.15"
      )
      .from(
        ".invite-line",
        { y: 22, autoAlpha: 0, duration: 0.9, stagger: 0.12 },
        "doors+=1.35"
      )
      .call(onOpened, [], "doors+=1.9")
      .from(".cue", { y: 20, autoAlpha: 0, duration: 0.8 }, "doors+=2.4")

    // Màn hình hẹp không đủ chỗ cho hai cánh thiệp: mở xong thì tan đi
    if (!wide) {
      tl.to(".gate-door", { autoAlpha: 0, duration: 0.7 }, "doors+=1.35")
    }
  })

  return (
    <header
      id="top"
      ref={root}
      className="relative isolate grid min-h-svh place-items-center overflow-clip bg-[radial-gradient(90%_70%_at_50%_45%,#8A1A2A_0%,#5E0B16_55%,#3F060E_100%)] px-4 py-10 text-[#F7EBD3]"
    >
      <div className="absolute inset-0 -z-10 pattern-gold" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-2.5 border border-gold-mid/45 after:absolute after:inset-[7px] after:border after:border-gold-mid/20 sm:inset-[18px]"
        aria-hidden="true"
      >
        {CORNERS.map((position) => (
          <img
            key={position}
            src={corner}
            alt=""
            className={cn("absolute w-[clamp(64px,8vw,104px)]", position)}
          />
        ))}
      </div>
      <img
        src={cloud}
        alt=""
        className="absolute top-[16%] left-[7%] hidden w-[clamp(110px,14vw,210px)] opacity-55 md:block"
      />
      <img
        src={cloud}
        alt=""
        className="absolute right-[7%] bottom-[18%] hidden w-[clamp(110px,14vw,210px)] -scale-x-100 opacity-55 md:block"
      />
      <Blossom
        className="top-[3%] right-0 w-[clamp(150px,25vw,370px)] -scale-x-100 opacity-90"
        delay={0.6}
      />
      <Blossom
        className="bottom-[2%] left-0 w-[clamp(100px,25vw,370px)] opacity-90"
        delay={0.9}
      />
      <Petals
        count={sealed ? 10 : 30}
        className="pointer-events-none absolute inset-0 z-20 size-full"
      />

      <div className="relative z-10 flex flex-col items-center">
        <div className="gate gate-float relative">
          <div
            className="gate-glow invisible absolute -inset-[45%] -z-10 bg-[radial-gradient(closest-side,rgb(255_226_150/0.55),rgb(243_220_152/0.16)_55%,transparent)]"
            aria-hidden="true"
          />
          <div className="gate-tilt gate-3d relative">
            <Invitation hidden={sealed} />

            <div className="gate-cover gate-3d pointer-events-none absolute inset-0">
              <Door side="left" />
              <Door side="right" />
              <Ribbon />
              <Seal />
              {stage !== "open" && (
                <button
                  type="button"
                  onClick={open}
                  disabled={!sealed}
                  aria-label={`Mở thiệp cưới của ${coupleName}`}
                  className="gate-arch pointer-events-auto absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-gold-mid disabled:cursor-default"
                />
              )}
            </div>
          </div>
        </div>

        <a
          href="#info"
          inert={stage !== "open"}
          className={cn(
            "cue mt-6 flex flex-col items-center gap-2.5 font-ui text-[11px] tracking-[0.28em] text-gold-mid uppercase hover:text-[#FFF0C2]",
            sealed && "invisible"
          )}
        >
          Khám phá thiệp mời
          <span className="relative h-9 w-px overflow-hidden bg-gold-mid/30 after:absolute after:-top-[40%] after:left-0 after:h-[40%] after:w-px after:animate-[drip_1.8s_ease-in-out_infinite] after:bg-[#FFF0C2]" />
        </a>
      </div>
    </header>
  )
}

/** Mặt trong của thiệp: ảnh cưới và thông tin lễ. */
function Invitation({ hidden }: { hidden: boolean }) {
  const side =
    "border-y border-gold/75 py-2 font-display text-[clamp(13px,3.4vw,15px)] font-semibold tracking-[0.14em] text-wine uppercase"
  return (
    <div
      inert={hidden}
      className="gate-arch relative isolate flex min-h-[clamp(580px,80svh,700px)] flex-col items-center overflow-hidden bg-cream pb-9 text-center text-bark shadow-[0_50px_90px_-30px_rgb(10_0_2/0.75)]"
    >
      <div className="absolute inset-0 pattern-wine" aria-hidden="true" />
      <div className="relative w-full grow basis-[270px] overflow-hidden mask-b-from-62% mask-b-to-100%">
        <img
          {...photoProps("veil", "(min-width: 490px) 430px, 88vw")}
          fetchPriority="high"
          className="invite-photo absolute inset-0 size-full object-cover object-[50%_50%]"
        />
      </div>
      <span className="invite-mark relative z-10 -mt-8 grid size-14 place-items-center rounded-full bg-[radial-gradient(circle_at_34%_30%,#B32539,#6A0E1B_72%)] text-[26px] text-gold-light shadow-[0_0_0_4px_var(--color-cream),0_0_0_5px_var(--color-gold)]">
        <Hy />
      </span>
      <div className="relative flex w-full flex-col items-center gap-2 px-6 pt-4">
        <span className="invite-line eyebrow text-[10.5px] tracking-[0.2em] text-gold-ink">
          Trân trọng báo tin Lễ Vu Quy
        </span>
        <h1 className="invite-names px-2 font-script text-[clamp(32px,9.6vw,48px)] leading-[1.25] whitespace-nowrap text-wine">
          {coupleName}
        </h1>
        <div className="invite-line grid w-full max-w-[340px] grid-cols-[1fr_auto_1fr] items-center gap-3.5">
          <span className={side}>{wedding.weekday}</span>
          <span className="flex flex-col items-center text-gold-ink">
            <span className="eyebrow text-[10px] tracking-[0.2em]">
              Tháng 12
            </span>
            <span className="font-display text-[clamp(48px,13vw,60px)] leading-none font-semibold text-wine lining-nums">
              19
            </span>
            <span className="eyebrow text-[10px] tracking-[0.2em]">2026</span>
          </span>
          <span className={cn(side, "lining-nums")}>{wedding.time}</span>
        </div>
        <p className="invite-line text-[17px] text-bark-soft italic">
          ({wedding.lunar})
        </p>
        <div className="invite-line">
          <Divider />
        </div>
        <p className="invite-line flex flex-col">
          <span className="font-display text-[22px] font-bold tracking-[0.12em] text-wine uppercase">
            {wedding.venue}
          </span>
          <span className="text-[clamp(15px,4.5vw,18px)] font-medium whitespace-nowrap">
            {wedding.address}
          </span>
        </p>
      </div>
      <span className="gate-line" aria-hidden="true" />
    </div>
  )
}

function Door({ side }: { side: "left" | "right" }) {
  const left = side === "left"
  return (
    <div
      aria-hidden="true"
      className={cn(
        "gate-door",
        left ? "door-l left-0 origin-left" : "door-r right-0 origin-right"
      )}
    >
      <div>
        {/* Mỗi cánh cắt một nửa của cùng một mặt thiệp */}
        <div className={cn("absolute inset-y-0 w-[200%]", !left && "right-0")}>
          <DoorFace />
        </div>
        <span
          className={cn(
            "absolute inset-y-0 w-3 from-[#7A4A14]/20 to-transparent",
            left ? "right-0 bg-linear-to-l" : "left-0 bg-linear-to-r"
          )}
        />
      </div>
      <div className="[transform:rotateY(180deg)]">
        <div className={cn("absolute inset-y-0 w-[200%]", left && "right-0")}>
          <div className="gate-arch relative size-full overflow-hidden bg-[#F0E2C6] pattern-wine">
            <span className="gate-line" />
            <Hy
              className={cn(
                "absolute top-1/2 text-[64px] text-gold/45",
                left ? "right-[18%]" : "left-[18%]"
              )}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function DoorFace() {
  return (
    <div className="gate-arch relative flex size-full flex-col items-center overflow-hidden bg-cream pattern-wine text-center text-bark">
      <span className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_30%,#FFFEFA,transparent),linear-gradient(to_bottom,transparent_70%,rgb(201_162_74/0.16))]" />
      <span className="gate-line" />
      <span className="gate-line opacity-50 [--i:16px]" />

      <div className="relative flex h-1/2 flex-col items-center justify-center gap-1 pt-6 pb-10">
        <span className="font-script text-[30px] leading-none text-gold-ink">
          Save the Date
        </span>
        <span className="mt-2 eyebrow text-[10px] text-bark-soft">
          Chung đôi hạnh phúc
        </span>
        <span className="mt-3 font-script text-[clamp(44px,13vw,60px)] leading-[1.05] text-wine">
          {wedding.bride.short}
        </span>
        <span className="font-script text-3xl leading-none text-gold">&</span>
        <span className="font-script text-[clamp(44px,13vw,60px)] leading-[1.05] text-wine">
          {wedding.groom.short}
        </span>
      </div>

      <div className="relative flex h-1/2 w-full flex-col items-center justify-between pt-[76px] pb-10">
        <div className="gate-hint flex flex-col items-center gap-1.5">
          <span className="text-xl font-medium italic">
            Chạm vào con dấu để mở thiệp
          </span>
          <span className="eyebrow animate-pulse text-[11px] font-semibold text-gold-ink">
            Tap to open
          </span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Divider />
          <span className="mt-1 font-display text-lg font-semibold tracking-[0.1em] text-wine uppercase lining-nums">
            {wedding.weekday}, {wedding.date}
          </span>
          <span className="text-[17px] text-bark-soft italic">
            ({wedding.lunar})
          </span>
        </div>
      </div>
    </div>
  )
}

function Ribbon() {
  const half =
    "ribbon-half h-full w-1/2 border-y border-gold bg-[linear-gradient(to_bottom,#5E0B16,#A32036_35%,#8E1B2A_60%,#5E0B16)] shadow-[0_8px_14px_-6px_rgb(60_10_10/0.5)]"
  return (
    <div
      className="absolute inset-x-0 top-1/2 flex h-[38px] -translate-y-1/2"
      aria-hidden="true"
    >
      <span className={cn(half, "origin-left")} />
      <span className={cn(half, "origin-right")} />
    </div>
  )
}

function Seal() {
  return (
    <div
      className="seal absolute top-1/2 left-1/2 -mt-[50px] -ml-[50px] size-[100px] drop-shadow-[0_8px_10px_rgb(60_20_0/0.45)]"
      aria-hidden="true"
    >
      <span className="seal-wave invisible absolute inset-0 rounded-full border-2 border-gold-light" />
      <span className="seal-halo absolute inset-0 animate-[halo_2.4s_ease-out_infinite] rounded-full border border-gold" />
      <div className="seal-art seal-shape absolute inset-0 grid place-items-center text-[46px] text-[#6A3A08]">
        <Hy className="drop-shadow-[0_1px_0_rgb(255_240_190/0.8)]" />
      </div>
    </div>
  )
}

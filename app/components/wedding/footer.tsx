import { coupleName, wedding } from "~/lib/wedding"

import { Blossom, Divider, Hy } from "./ornaments"
import { Petals } from "./petals"
import { Reveal } from "./reveal"

export function Footer() {
  return (
    <footer className="relative isolate overflow-clip bg-[radial-gradient(90%_80%_at_50%_100%,#6E1220_0%,#43070F_60%,#2E040A_100%)] px-6 pt-[clamp(96px,11vw,140px)] pb-[clamp(120px,12vw,150px)] text-center text-[#F7EBD3]">
      <div className="absolute inset-0 -z-10 pattern-gold" aria-hidden="true" />
      <Blossom className="bottom-0 -left-6 -z-10 w-[clamp(170px,24vw,340px)] opacity-55" />
      <Blossom
        className="-right-6 bottom-0 -z-10 w-[clamp(170px,24vw,340px)] -scale-x-100 opacity-55"
        delay={0.3}
      />
      <Petals
        count={22}
        className="pointer-events-none absolute inset-0 size-full"
      />
      <Reveal className="relative mx-auto flex max-w-[720px] flex-col items-center gap-3.5">
        <Hy className="text-[72px] text-gold-mid" />
        <p className="foil px-[0.15em] font-script text-[clamp(40px,11.5vw,88px)] leading-[1.3] whitespace-nowrap">
          {coupleName}
        </p>
        <span className="eyebrow text-gold-mid">
          {wedding.weekday} · {wedding.date}
        </span>
        <p className="my-2 text-[clamp(20px,2vw,24px)] leading-relaxed text-balance text-[#EADDC6] italic">
          Sự hiện diện của Quý Gia Đình là niềm vinh hạnh cho gia đình chúng
          tôi.
        </p>
        <Divider />
        <div className="mt-3 flex flex-col items-center gap-1.5">
          <span className="eyebrow text-gold-mid">Chủ hôn</span>
          <p className="font-display text-[clamp(16px,1.8vw,20px)] font-semibold tracking-[0.1em] text-balance text-gold-light uppercase">
            {wedding.hosts}
          </p>
          <p className="font-script text-[40px] leading-tight text-gold-mid">
            Kính mời
          </p>
        </div>
        <p className="mt-8 font-ui text-xs leading-relaxed tracking-[0.18em] text-balance text-[#D9C7A8] uppercase">
          Cảm ơn bạn đã ghé thăm thiệp cưới của chúng mình
        </p>
      </Reveal>
    </footer>
  )
}

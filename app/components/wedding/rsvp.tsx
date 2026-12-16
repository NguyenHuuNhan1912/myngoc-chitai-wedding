import { CalendarDays, Clock, MapPin, Send } from "lucide-react"
import { AnimatePresence, motion, useAnimate } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { useFetcher } from "react-router"

import { burst } from "~/lib/confetti"
import {
  MAX_NAME,
  MAX_WISH,
  parseRsvp,
  SIDE_LABEL,
  type RsvpErrors,
  type RsvpResult,
  type WeddingRsvp,
} from "~/lib/rsvp"
import { cn } from "~/lib/utils"
import { wedding } from "~/lib/wedding"

import { PillButton } from "./button"
import { InkTitle, Section } from "./ornaments"
import { Reveal } from "./reveal"

export function Rsvp({ onSent }: { onSent: (rsvp: WeddingRsvp) => void }) {
  const [sent, setSent] = useState<WeddingRsvp | null>(null)

  return (
    <Section id="rsvp" tone="cream">
      <div className="grid items-center gap-[clamp(48px,6vw,96px)] lg:grid-cols-2">
        <Intro />
        <Reveal from="right">
          <div className="relative border border-gold/55 bg-ivory p-[clamp(26px,5vw,48px)] shadow-[0_40px_80px_-40px_rgb(74_8_16/0.45)] before:pointer-events-none before:absolute before:inset-2 before:border before:border-gold/25">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={sent ? "thanks" : "form"}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {sent ? (
                  <Thanks rsvp={sent} onAgain={() => setSent(null)} />
                ) : (
                  <RsvpForm
                    onSent={(rsvp) => {
                      setSent(rsvp)
                      onSent(rsvp)
                    }}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

function Intro() {
  const facts = [
    { icon: CalendarDays, text: `${wedding.weekday}, ${wedding.date}` },
    { icon: Clock, text: `${wedding.time} sáng` },
    { icon: MapPin, text: `${wedding.venue} · ${wedding.address}` },
  ]
  return (
    <Reveal
      from="left"
      className="flex flex-col items-center gap-3 text-center lg:items-start lg:text-left"
    >
      <span className="eyebrow text-gold-ink">Xác nhận tham dự</span>
      <InkTitle className="lg:-ml-[0.15em]">Hẹn gặp bạn nhé!</InkTitle>
      <p className="max-w-[560px] text-[clamp(19px,1.6vw,21px)] leading-relaxed text-pretty text-bark-soft italic">
        Sự hiện diện của Quý Gia Đình là niềm vinh hạnh cho gia đình chúng tôi.
        Bạn vui lòng xác nhận để chúng mình chuẩn bị đón tiếp chu đáo nhất.
      </p>
      <ul className="mt-4 flex flex-col gap-3.5 text-left">
        {facts.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-3.5 text-[19px]">
            <span
              className="grid size-11 shrink-0 place-items-center rounded-full border border-gold/70 text-wine"
              aria-hidden="true"
            >
              <Icon className="size-5 stroke-[1.5]" />
            </span>
            <span className="lining-nums">{text}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

const label =
  "mb-2.5 block font-ui text-xs font-semibold tracking-[0.16em] text-bark-soft uppercase"
const field =
  "block w-full border-b border-wine/30 bg-transparent px-0.5 pt-2.5 pb-3 text-[21px] font-medium outline-none placeholder:text-[#8C7067] placeholder:italic"

function RsvpForm({ onSent }: { onSent: (rsvp: WeddingRsvp) => void }) {
  const fetcher = useFetcher<RsvpResult>()
  const [errors, setErrors] = useState<RsvpErrors>({})
  const [attendance, setAttendance] = useState("attending")
  const [side, setSide] = useState("")
  const [wishLength, setWishLength] = useState(0)
  const [scope, animate] = useAnimate<HTMLFormElement>()
  const sending = fetcher.state !== "idle"

  const clear = (key: keyof RsvpErrors) =>
    setErrors((current) => ({ ...current, [key]: undefined, form: undefined }))

  const submit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sending) return
    const data = new FormData(e.currentTarget)
    const parsed = parseRsvp(data)
    if ("errors" in parsed) {
      setErrors(parsed.errors)
      animate(scope.current, { x: [0, -8, 8, -5, 4, 0] }, { duration: 0.5 })
      scope.current
        .querySelector<HTMLElement>(
          parsed.errors.name ? "#rsvp-name" : "#side-bride"
        )
        ?.focus()
      return
    }
    setErrors({})
    void fetcher.submit(data, { method: "post" })
  }

  // Mỗi kết quả server trả về chỉ xử lý đúng một lần
  const handled = useRef<RsvpResult>(undefined)
  useEffect(() => {
    const result = fetcher.data
    if (!result || handled.current === result) return
    handled.current = result
    if (!result.ok) {
      setErrors(result.errors)
      return
    }
    const box = scope.current.getBoundingClientRect()
    void burst(
      (box.left + box.width / 2) / innerWidth,
      Math.min(0.8, (box.top + box.height / 2) / innerHeight),
      1.4
    )
    onSent(result.rsvp)
  }, [fetcher.data, onSent, scope])

  return (
    <form
      ref={scope}
      onSubmit={submit}
      noValidate
      className="flex flex-col gap-7"
    >
      <h3 className="font-display text-[26px] font-semibold text-wine">
        Phiếu xác nhận
      </h3>
      <div>
        <label className={label} htmlFor="rsvp-name">
          Họ và tên
        </label>
        <Underline>
          <input
            id="rsvp-name"
            className={field}
            name="name"
            onChange={() => clear("name")}
            placeholder="Nhập họ tên của bạn"
            autoComplete="name"
            maxLength={MAX_NAME}
            aria-invalid={Boolean(errors.name)}
            aria-describedby="rsvp-name-error"
          />
        </Underline>
        <FieldError id="rsvp-name-error">{errors.name}</FieldError>
      </div>

      <fieldset aria-describedby="rsvp-side-error">
        <legend className={label}>Bạn là khách của</legend>
        <div className="flex flex-wrap gap-2.5">
          {(["bride", "groom"] as const).map((value) => (
            <Choice
              key={value}
              id={`side-${value}`}
              name="side"
              value={value}
              checked={side === value}
              onPick={() => {
                setSide(value)
                clear("side")
              }}
            >
              {SIDE_LABEL[value]}
            </Choice>
          ))}
        </div>
        <FieldError id="rsvp-side-error">{errors.side}</FieldError>
      </fieldset>

      <fieldset>
        <legend className={label}>Bạn sẽ tham dự chứ?</legend>
        <div className="flex flex-wrap gap-2.5">
          <Choice
            name="attendance"
            value="attending"
            checked={attendance === "attending"}
            onPick={() => setAttendance("attending")}
          >
            Chắc chắn sẽ đến
          </Choice>
          <Choice
            name="attendance"
            value="not_attending"
            checked={attendance === "not_attending"}
            onPick={() => setAttendance("not_attending")}
          >
            Rất tiếc, không thể đến
          </Choice>
        </div>
      </fieldset>

      <div className="relative">
        <label className={label} htmlFor="rsvp-wish">
          Lời chúc gửi cô dâu & chú rể
        </label>
        <Underline>
          <textarea
            id="rsvp-wish"
            className={cn(field, "min-h-28 resize-y leading-normal")}
            name="wish"
            onChange={(e) => setWishLength(e.target.value.length)}
            placeholder="Viết đôi lời yêu thương…"
            maxLength={MAX_WISH}
          />
        </Underline>
        <span
          className="absolute right-0 -bottom-6 font-ui text-xs text-bark-soft tabular-nums"
          aria-hidden="true"
        >
          {wishLength}/{MAX_WISH}
        </span>
      </div>

      <PillButton
        type="submit"
        tone="wine"
        disabled={sending}
        className="mt-2 min-h-14 w-full text-[15px]"
      >
        {sending ? (
          <span
            className="size-[18px] animate-spin rounded-full border-2 border-cream/35 border-t-cream"
            aria-hidden="true"
          />
        ) : (
          <Send aria-hidden="true" />
        )}
        {sending ? "Đang gửi…" : "Gửi xác nhận"}
      </PillButton>
      <FieldError id="rsvp-form-error">{errors.form}</FieldError>
    </form>
  )
}

function FieldError({ id, children }: { id: string; children?: string }) {
  return (
    <span
      id={id}
      role="alert"
      className="mt-2 block font-ui text-[13px] text-[#A3192E] empty:hidden"
    >
      {children}
    </span>
  )
}

function Underline({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative block after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-linear-to-r after:from-gold after:to-wine after:transition-transform after:duration-500 after:ease-silk focus-within:after:scale-x-100">
      {children}
    </span>
  )
}

function Choice({
  id,
  name,
  value,
  checked,
  onPick,
  children,
}: {
  id?: string
  name: string
  value: string
  checked: boolean
  onPick: () => void
  children: React.ReactNode
}) {
  return (
    <label
      className={cn(
        "relative inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full border pr-5 pl-4 font-ui text-sm transition duration-300 select-none hover:border-wine/60 active:scale-[0.97] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold",
        checked ? "border-wine bg-wine/6 text-wine" : "border-wine/25"
      )}
    >
      <input
        type="radio"
        id={id}
        name={name}
        value={value}
        className="sr-only"
        checked={checked}
        onChange={onPick}
      />
      <span
        className={cn(
          "grid size-[18px] place-items-center rounded-full border",
          checked ? "border-wine" : "border-wine/45"
        )}
        aria-hidden="true"
      >
        <motion.span
          className="size-[9px] rounded-full bg-wine"
          initial={false}
          animate={{ scale: checked ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 22 }}
        />
      </span>
      {children}
    </label>
  )
}

function Thanks({ rsvp, onAgain }: { rsvp: WeddingRsvp; onAgain: () => void }) {
  const draw = (delay: number) => ({
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 0.8, delay, ease: "easeInOut" as const },
  })
  return (
    <div
      role="status"
      className="flex flex-col items-center gap-3 py-5 text-center"
    >
      <svg
        viewBox="0 0 80 80"
        fill="none"
        className="size-24"
        aria-hidden="true"
      >
        <motion.circle
          cx="40"
          cy="40"
          r="36"
          stroke="#C9A24A"
          strokeWidth="1.5"
          {...draw(0.1)}
        />
        <motion.path
          d="M25 41l10 10 21-22"
          stroke="#7A1220"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...draw(0.7)}
        />
      </svg>
      <p className="max-w-full font-script text-[clamp(40px,4vw,52px)] leading-tight wrap-break-word text-wine">
        Cảm ơn {rsvp.guest_name}!
      </p>
      <p className="mb-2.5 max-w-[380px] text-xl leading-relaxed text-bark-soft">
        {rsvp.attendance_status === "attending"
          ? `Chúng mình đã ghi nhận xác nhận của bạn. Hẹn gặp bạn tại tư gia lúc ${wedding.time}, ${wedding.weekday} ${wedding.date} nhé!`
          : "Tiếc quá vì bạn không thể đến. Cảm ơn bạn đã dành tình cảm cho chúng mình!"}
      </p>
      <PillButton tone="ghost" onClick={onAgain}>
        Gửi thêm một xác nhận
      </PillButton>
    </div>
  )
}

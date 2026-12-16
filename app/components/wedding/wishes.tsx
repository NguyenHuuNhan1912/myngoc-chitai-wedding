import { PenLine } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { Suspense } from "react"
import { Await } from "react-router"

import { SIDE_LABEL, type Wish } from "~/lib/rsvp"

import { PillLink } from "./button"
import { Hy, Section, SectionHead } from "./ornaments"

const TILT = [-1.4, 1, -0.6, 1.5]
const GRID = "grid items-start gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3"

/**
 * `saved` là danh sách đang tải từ Supabase, `fresh` là lời chúc khách vừa
 * gửi trong lượt xem này nên hiện ngay lên đầu.
 */
export function Wishes({
  saved,
  fresh,
}: {
  saved: Promise<Wish[]>
  fresh: Wish[]
}) {
  return (
    <Section id="wishes" tone="dark">
      <SectionHead dark eyebrow="Sổ lưu bút" title="Lời chúc yêu thương" />
      <Suspense fallback={<Loading />}>
        <Await
          resolve={saved}
          errorElement={
            <>
              <Note>
                Chưa tải được sổ lưu bút, bạn tải lại trang giúp chúng mình nhé.
              </Note>
              <WishGrid wishes={fresh} />
            </>
          }
        >
          {(list) => {
            const ids = new Set(fresh.map((wish) => wish.id))
            const wishes = [...fresh, ...list.filter(({ id }) => !ids.has(id))]
            return wishes.length ? (
              <WishGrid wishes={wishes} />
            ) : (
              <Note>Hãy là người đầu tiên gửi lời chúc đến đôi uyên ương.</Note>
            )
          }}
        </Await>
      </Suspense>
      <div className="mt-14 flex justify-center">
        <PillLink tone="gold" href="#rsvp">
          <PenLine aria-hidden="true" />
          Gửi lời chúc của bạn
        </PillLink>
      </div>
    </Section>
  )
}

function Note({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-10 text-center text-xl text-balance text-[#EADDC6] italic">
      {children}
    </p>
  )
}

function Loading() {
  return (
    <div className={GRID} role="status" aria-label="Đang tải lời chúc">
      {[0, 1, 2].map((card) => (
        <div
          key={card}
          className="flex animate-pulse flex-col gap-3.5 border border-gold-mid/20 bg-cream/5 px-7 py-8 *:h-3 *:rounded-full *:bg-gold-mid/20"
        >
          <span className="w-1/3" />
          <span />
          <span className="w-4/5" />
          <span className="mt-3 w-2/5" />
        </div>
      ))}
    </div>
  )
}

function WishGrid({ wishes }: { wishes: Wish[] }) {
  return (
    <div className={GRID}>
      <AnimatePresence initial={false}>
        {wishes.map((wish, i) => (
          <WishCard
            key={wish.id}
            wish={wish}
            tilt={TILT[(wishes.length - 1 - i) % TILT.length]}
            delay={(i % 3) * 0.1}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}

function WishCard({
  wish,
  tilt,
  delay,
}: {
  wish: Wish
  tilt: number
  delay: number
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 60, rotate: tilt * 6, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt, scale: 1 }}
      whileHover={{ rotate: 0, y: -6, transition: { duration: 0.35 } }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 110, damping: 16, delay }}
      className="relative bg-cream px-7 pt-8 pb-6 text-bark shadow-[0_24px_44px_-22px_rgb(0_0_0/0.65)] before:pointer-events-none before:absolute before:inset-1.5 before:border before:border-gold/50"
    >
      <span
        className="absolute -top-4 right-5 grid size-11 place-items-center rounded-full bg-wine text-xl text-gold-mid shadow-[0_0_0_3px_var(--color-cream),0_0_0_4px_rgb(201_162_74/0.7),0_6px_12px_rgb(0_0_0/0.3)]"
        aria-hidden="true"
      >
        <Hy />
      </span>
      <span
        className="block h-6 font-script text-6xl leading-none text-gold"
        aria-hidden="true"
      >
        “
      </span>
      <p className="mt-2 mb-4 text-xl leading-normal font-medium text-pretty wrap-break-word whitespace-pre-line italic">
        {wish.wish_message}
      </p>
      <div className="flex flex-col gap-0.5 border-t border-dashed border-wine/20 pt-3">
        <span className="font-script text-3xl leading-tight wrap-break-word text-wine">
          {wish.guest_name}
        </span>
        <span className="font-ui text-[11px] tracking-[0.14em] text-bark-soft uppercase">
          Khách {SIDE_LABEL[wish.guest_side]}
          {wish.attendance_status === "attending" && " · Sẽ tham dự"}
          {wish.attendance_status === "not_attending" && " · Chúc từ xa"}
        </span>
      </div>
    </motion.article>
  )
}

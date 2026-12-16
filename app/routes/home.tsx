import { useLenis } from "lenis/react"
import { MotionConfig } from "motion/react"
import { useCallback, useEffect, useRef, useState } from "react"

import { Countdown } from "~/components/wedding/countdown"
import { Cover, type Stage } from "~/components/wedding/cover"
import {
  MusicButton,
  ScrollProgress,
  Toast,
} from "~/components/wedding/floating"
import { Footer } from "~/components/wedding/footer"
import { Gallery } from "~/components/wedding/gallery"
import { Info } from "~/components/wedding/info"
import { Interlude } from "~/components/wedding/interlude"
import { Rsvp } from "~/components/wedding/rsvp"
import { SaveDate } from "~/components/wedding/save-date"
import { SmoothScroll } from "~/components/wedding/smooth-scroll"
import { Story } from "~/components/wedding/story"
import { Wishes } from "~/components/wedding/wishes"
import { ScrollTrigger } from "~/lib/gsap"
import { MusicBox } from "~/lib/music-box"
import {
  parseRsvp,
  sendFailed,
  toWish,
  type RsvpResult,
  type WeddingRsvp,
  type Wish,
} from "~/lib/rsvp"
import { createRsvp, listWishes } from "~/lib/rsvp.server"
import { coupleName, wedding } from "~/lib/wedding"

import type { Route } from "./+types/home"

export function meta() {
  const title = `Thiệp cưới ${coupleName} · ${wedding.date}`
  const description = `Trân trọng kính mời bạn đến dự Lễ Vu Quy của ${coupleName}, ${wedding.time} ${wedding.weekday} ${wedding.date} tại ${wedding.venue}, ${wedding.address}.`
  return [
    { title },
    { name: "description", content: description },
    { name: "theme-color", content: "#5E0B16" },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
  ]
}

/** GET: lấy lời chúc. Không chờ, để thiệp hiện ngay kể cả khi mạng chậm.. */
export function loader() {
  const wishes = listWishes().catch((error) => {
    console.error("[wishes]", error)
    throw error
  })
  return { wishes }
}

/** POST: lưu phiếu xác nhận của khách. */
export async function action({
  request,
}: Route.ActionArgs): Promise<RsvpResult> {
  const parsed = parseRsvp(await request.formData())
  if ("errors" in parsed) return { ok: false, errors: parsed.errors }
  try {
    return { ok: true, rsvp: await createRsvp(parsed.values) }
  } catch (error) {
    console.error("[rsvp]", error)
    return sendFailed()
  }
}

/** Khách mất mạng lúc gửi thì báo lỗi trong form thay vì hỏng cả trang. */
export async function clientAction({
  serverAction,
}: Route.ClientActionArgs): Promise<RsvpResult> {
  try {
    return await serverAction()
  } catch {
    return sendFailed()
  }
}

/** Lời chúc mới được chèn thẳng từ kết quả lưu nên không cần tải lại. */
export function shouldRevalidate() {
  return false
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const [stage, setStage] = useState<Stage>("sealed")
  const [playing, setPlaying] = useState(false)
  const [toast, setToast] = useState("")
  const [fresh, setFresh] = useState<Wish[]>([])
  const music = useRef<MusicBox | null>(null)

  useEffect(() => () => music.current?.dispose(), [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(""), 3600)
    return () => clearTimeout(timer)
  }, [toast])

  const play = () => {
    music.current ??= new MusicBox()
    setPlaying(music.current.start())
  }
  const toggleMusic = () => {
    if (!playing) return play()
    music.current?.stop()
    setPlaying(false)
  }

  const handleSent = useCallback((rsvp: WeddingRsvp) => {
    const wish = toWish(rsvp)
    if (wish) setFresh((list) => [wish, ...list])
    setToast("Cảm ơn bạn đã dành tình cảm cho chúng mình!")
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <ScrollLock locked={stage !== "open"} />
        <div className="site overflow-x-clip bg-cream font-serif text-bark lining-nums antialiased">
          <ScrollProgress />
          <Cover
            stage={stage}
            onBreakSeal={() => {
              setStage("opening")
              play()
            }}
            onOpened={() => setStage("open")}
          />
          <main inert={stage !== "open"}>
            <Info />
            <Interlude />
            <Countdown />
            <Story />
            <Gallery />
            <SaveDate />
            <Rsvp onSent={handleSent} />
            <Wishes saved={loaderData.wishes} fresh={fresh} />
          </main>
          <Footer />
          {stage !== "sealed" && (
            <MusicButton playing={playing} onToggle={toggleMusic} />
          )}
          <Toast message={toast} />
        </div>
      </SmoothScroll>
    </MotionConfig>
  )
}

/** Giữ khách ở bìa thiệp cho tới khi thiệp được mở. */
function ScrollLock({ locked }: { locked: boolean }) {
  const lenis = useLenis()
  useEffect(() => {
    if (!locked) {
      ScrollTrigger.refresh()
      return
    }
    window.scrollTo(0, 0)
    document.documentElement.classList.add("is-sealed")
    lenis?.stop()
    return () => {
      document.documentElement.classList.remove("is-sealed")
      lenis?.start()
    }
  }, [locked, lenis])
  return null
}

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react"

import { cn } from "~/lib/utils"

import { Hy } from "./ornaments"

/** Vạch vàng trên cùng cho biết đã đọc tới đâu. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-linear-to-r from-[#B8892F] via-gold-light to-[#B8892F]"
      style={{ scaleX }}
      aria-hidden="true"
    />
  )
}

export function MusicButton({
  playing,
  onToggle,
}: {
  playing: boolean
  onToggle: () => void
}) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-pressed={playing}
      aria-label="Nhạc nền"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className="group fixed right-[clamp(14px,2.4vw,28px)] bottom-[clamp(14px,2.4vw,28px)] z-40 flex h-14 cursor-pointer items-center rounded-full border border-gold-mid/75 bg-wine-deep/90 px-[7px] text-gold-light shadow-[0_14px_34px_-10px_rgb(30_2_6/0.6)] backdrop-blur-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold-light"
    >
      <span
        className={cn(
          "grid size-[42px] shrink-0 place-items-center rounded-full border border-gold bg-[repeating-radial-gradient(circle,#2A030A_0_2px,#3D0812_2px_4px)] text-gold-mid",
          playing && "animate-[spin_6s_linear_infinite]"
        )}
      >
        <Hy />
      </span>
      {/* Chỉ bung chữ khi rê chuột để không che nội dung */}
      <span className="hidden max-w-0 items-center gap-3 overflow-hidden opacity-0 transition-all duration-500 ease-silk group-hover:max-w-52 group-hover:pr-3 group-hover:pl-3 group-hover:opacity-100 sm:flex">
        {playing && (
          <span className="flex h-[18px] items-end gap-[3px]">
            {[0, -0.35, -0.7, -0.15].map((delay) => (
              <i
                key={delay}
                className="h-1 w-[3px] animate-[equalizer_1s_ease-in-out_infinite] rounded-sm bg-gold-mid"
                style={{ animationDelay: `${delay}s` }}
              />
            ))}
          </span>
        )}
        <span className="font-ui text-xs tracking-[0.12em] whitespace-nowrap uppercase">
          {playing ? "Tắt nhạc" : "Bật nhạc"}
        </span>
      </span>
    </motion.button>
  )
}

export function Toast({ message }: { message: string }) {
  return (
    <div
      className="pointer-events-none fixed inset-x-4 bottom-[92px] z-50 flex justify-center"
      role="status"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12 }}
            className="flex items-center gap-3 rounded-full border border-gold-mid/70 bg-wine-deep px-5 py-3.5 font-ui text-sm text-[#F7EBD3] shadow-[0_20px_40px_-14px_rgb(30_2_6/0.6)]"
          >
            <Hy className="shrink-0 text-lg text-gold-mid" />
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

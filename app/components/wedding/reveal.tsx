import { motion } from "motion/react"

const FROM = {
  up: { opacity: 0, y: 48 },
  left: { opacity: 0, x: -56 },
  right: { opacity: 0, x: 56 },
  zoom: { opacity: 0, scale: 0.8 },
}

/** Hiện dần khi cuộn tới. */
export function Reveal({
  from = "up",
  delay = 0,
  className,
  children,
}: {
  from?: keyof typeof FROM
  delay?: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <motion.div
      className={className}
      initial={FROM[from]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

import { useEffect, useRef } from "react"

const COLORS = [
  ["#FFF0C2", "#C9A24A"],
  ["#F3DC98", "#B8892F"],
  ["#E46A79", "#9E1B2C"],
]

type Petal = {
  x: number
  y: number
  size: number
  speed: number
  sway: number
  phase: number
  spin: number
  color: string[]
}

/** Cánh hoa rơi vẽ bằng canvas, tự dừng khi không nhìn thấy. */
export function Petals({
  count = 26,
  className,
}: {
  count?: number
  className?: string
}) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let width = 0
    let height = 0
    let frame = 0
    let last = 0

    const spawn = (anywhere: boolean): Petal => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -20,
      size: 6 + Math.random() * 8,
      speed: 26 + Math.random() * 38,
      sway: 14 + Math.random() * 26,
      phase: Math.random() * Math.PI * 2,
      spin: 0.5 + Math.random() * 1.3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    })

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }
    resize()
    const petals = Array.from({ length: count }, () => spawn(true))

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.clearRect(0, 0, width, height)
      petals.forEach((p, i) => {
        p.y += p.speed * dt
        p.phase += p.spin * dt
        if (p.y > height + 20) {
          petals[i] = spawn(false)
          return
        }
        const s = p.size
        ctx.save()
        // mờ dần khi gần chạm đáy
        ctx.globalAlpha = Math.max(0, Math.min(0.85, (height - p.y) / 140))
        ctx.translate(p.x + Math.sin(p.phase) * p.sway, p.y)
        ctx.rotate(p.phase * 0.8)
        // co giãn một trục để giả cảm giác cánh hoa lật trong không gian
        ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(p.phase * 1.3)))
        const fill = ctx.createLinearGradient(-s, -s, s, s)
        fill.addColorStop(0, p.color[0])
        fill.addColorStop(1, p.color[1])
        ctx.fillStyle = fill
        ctx.beginPath()
        ctx.moveTo(-s, s * 0.2)
        ctx.bezierCurveTo(-s * 0.6, -s, s * 0.6, -s, s, 0)
        ctx.bezierCurveTo(s * 0.5, s * 0.8, -s * 0.5, s * 0.8, -s, s * 0.2)
        ctx.fill()
        ctx.restore()
      })
      frame = requestAnimationFrame(draw)
    }

    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) {
        last = performance.now()
        frame = requestAnimationFrame(draw)
      }
    })
    visible.observe(canvas)
    const sized = new ResizeObserver(resize)
    sized.observe(canvas)
    return () => {
      cancelAnimationFrame(frame)
      visible.disconnect()
      sized.disconnect()
    }
  }, [count])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}

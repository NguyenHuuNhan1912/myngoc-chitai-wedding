const COLORS = ["#F3DC98", "#C9A24A", "#FFF0C2", "#B32539", "#E46A79"]

/** Tung cánh hoa và giấy vàng từ một điểm trên màn hình (toạ độ 0..1). */
export async function burst(x: number, y: number, power = 1) {
  const { default: confetti } = await import("canvas-confetti")
  const petal = confetti.shapeFromPath({
    path: "M0 10C0 3 5 0 10 0C10 6 7 10 0 10Z",
  })
  const base = {
    origin: { x, y },
    colors: COLORS,
    disableForReducedMotion: true,
    zIndex: 60,
  }
  void confetti({
    ...base,
    particleCount: Math.round(46 * power),
    spread: 110,
    startVelocity: 30 * power,
    gravity: 0.65,
    ticks: 260,
    scalar: 1.5,
    shapes: [petal],
  })
  void confetti({
    ...base,
    particleCount: Math.round(50 * power),
    spread: 360,
    startVelocity: 20 * power,
    gravity: 0.5,
    ticks: 180,
    scalar: 0.55,
    shapes: ["circle"],
    colors: COLORS.slice(0, 3),
  })
}

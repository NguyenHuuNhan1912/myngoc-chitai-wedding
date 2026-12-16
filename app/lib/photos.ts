const files = import.meta.glob<string>("../assets/photos/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
})

const WIDTHS = [480, 900, 1500] as const

export type PhotoName =
  | "garden-couple"
  | "studio-couple"
  | "bride"
  | "vows"
  | "veil"
  | "groom"
  | "hand-kiss"
  | "studio-smile"

export const photoAlt: Record<PhotoName, string> = {
  "garden-couple": "Mỹ Ngọc và Chí Tài nắm tay nhau trong khu vườn xanh",
  "studio-couple": "Mỹ Ngọc khoác tay Chí Tài bên bức tường trắng",
  bride: "Cô dâu Mỹ Ngọc cầm bó hoa trắng trong vườn",
  vows: "Hai người cùng đọc lời hẹn ước",
  veil: "Chí Tài nâng khăn voan che cho Mỹ Ngọc",
  groom: "Chú rể Chí Tài cầm bó hoa trắng trong vườn",
  "hand-kiss": "Chí Tài hôn lên tay Mỹ Ngọc",
  "studio-smile": "Mỹ Ngọc và Chí Tài mỉm cười bên nhau",
}

const url = (name: PhotoName, width: number) =>
  files[`../assets/photos/${name}-${width}.webp`]

export function photoProps(name: PhotoName, sizes: string) {
  return {
    src: url(name, 900),
    srcSet: WIDTHS.map((w) => `${url(name, w)} ${w}w`).join(", "),
    sizes,
    width: 1707,
    height: 2560,
    alt: photoAlt[name],
    decoding: "async" as const,
  }
}

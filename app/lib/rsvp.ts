/** Model khớp với bảng `public.wedding_rsvps` trên Supabase. */

export type AttendanceStatus = "attending" | "not_attending" | "pending"
export type GuestSide = "bride" | "groom"

export type WeddingRsvp = {
  id: string
  guest_name: string
  attendance_status: AttendanceStatus
  guest_side: GuestSide
  wish_message: string | null
  created_at: string
  updated_at: string
}

export type WeddingRsvpInsert = Pick<
  WeddingRsvp,
  "guest_name" | "attendance_status" | "guest_side" | "wish_message"
>

/** Kiểu dữ liệu truyền cho Supabase client để có gợi ý cột và kiểm tra kiểu. */
export type Database = {
  public: {
    Tables: {
      wedding_rsvps: {
        Row: WeddingRsvp
        Insert: WeddingRsvpInsert
        Update: Partial<WeddingRsvpInsert>
        Relationships: []
      }
    }
    Views: Record<never, never>
    Functions: Record<never, never>
  }
}

/** Một lời chúc hiển thị trong sổ lưu bút. */
export type Wish = Pick<
  WeddingRsvp,
  "id" | "guest_name" | "attendance_status" | "guest_side"
> & { wish_message: string }

export const MAX_NAME = 80
export const MAX_WISH = 300

export const SIDE_LABEL: Record<GuestSide, string> = {
  bride: "Nhà gái",
  groom: "Nhà trai",
}

export type RsvpErrors = Partial<Record<"name" | "side" | "form", string>>

export type RsvpResult =
  { ok: true; rsvp: WeddingRsvp } | { ok: false; errors: RsvpErrors }

export const sendFailed = (): RsvpResult => ({
  ok: false,
  errors: { form: "Chưa gửi được, bạn thử lại giúp chúng mình nhé." },
})

/** Kiểm tra phiếu xác nhận, dùng chung cho trình duyệt và server. */
export function parseRsvp(
  data: FormData
): { values: WeddingRsvpInsert } | { errors: RsvpErrors } {
  const text = (key: string) => String(data.get(key) ?? "").trim()
  const name = text("name").slice(0, MAX_NAME)
  const side = text("side")
  const wish = text("wish").slice(0, MAX_WISH)

  const errors: RsvpErrors = {}
  if (!name) errors.name = "Bạn vui lòng cho chúng mình biết tên nhé."
  if (side !== "bride" && side !== "groom") {
    errors.side = "Bạn chọn giúp là khách nhà gái hay nhà trai nhé."
    return { errors }
  }
  if (errors.name) return { errors }

  return {
    values: {
      guest_name: name,
      guest_side: side,
      attendance_status:
        text("attendance") === "not_attending" ? "not_attending" : "attending",
      wish_message: wish || null,
    },
  }
}

export function toWish(rsvp: WeddingRsvp): Wish | null {
  const { id, guest_name, attendance_status, guest_side, wish_message } = rsvp
  if (!wish_message) return null
  return { id, guest_name, attendance_status, guest_side, wish_message }
}

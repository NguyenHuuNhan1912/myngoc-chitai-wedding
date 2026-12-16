import { createClient, type SupabaseClient } from "@supabase/supabase-js"

import type { Database, WeddingRsvp, WeddingRsvpInsert, Wish } from "~/lib/rsvp"

const MAX_WISHES = 200

let client: SupabaseClient<Database> | undefined

function supabase() {
  const url = import.meta.env.VITE_SUPABASE_URL
  const key = import.meta.env.VITE_SUPABASE_API_KEY
  if (!url || !key) {
    throw new Error(
      "Thiếu VITE_SUPABASE_URL hoặc VITE_SUPABASE_API_KEY trong file .env"
    )
  }
  client ??= createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
  return client
}

/** Các lời chúc mới nhất. Phiếu không kèm lời chúc thì không hiện. */
export async function listWishes(): Promise<Wish[]> {
  const { data, error } = await supabase()
    .from("wedding_rsvps")
    .select("id, guest_name, attendance_status, guest_side, wish_message")
    .not("wish_message", "is", null)
    .neq("wish_message", "")
    .order("created_at", { ascending: false })
    .limit(MAX_WISHES)
    .overrideTypes<Wish[], { merge: false }>()
  if (error) throw error
  return data
}

export async function createRsvp(
  values: WeddingRsvpInsert
): Promise<WeddingRsvp> {
  const { data, error } = await supabase()
    .from("wedding_rsvps")
    .insert(values)
    .select()
    .single()
  if (error) throw error
  return data
}

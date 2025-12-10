import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { customer_id, gift_type } = body

    if (!customer_id || !gift_type || !["milk", "cookies"].includes(gift_type)) {
      return NextResponse.json({ error: "Invalid gift type" }, { status: 400 })
    }

    const supabase = await createClient()

    // Check if gift exists
    const { data: existing } = await supabase
      .from("gifts_for_santa")
      .select("id")
      .eq("customer_id", customer_id)
      .single()

    let result
    if (existing) {
      const { data, error } = await supabase
        .from("gifts_for_santa")
        .update({ gift_type, updated_at: new Date().toISOString() })
        .eq("customer_id", customer_id)
        .select()
        .single()
      result = { data, error }
    } else {
      const { data, error } = await supabase
        .from("gifts_for_santa")
        .insert([{ customer_id, gift_type }])
        .select()
        .single()
      result = { data, error }
    }

    if (result.error) throw result.error

    return NextResponse.json({ gift: result.data, message: "Gift selection updated" }, { status: 200 })
  } catch (error) {
    console.error("[v0] Error updating gift:", error)
    return NextResponse.json({ error: "Failed to update gift selection" }, { status: 500 })
  }
}

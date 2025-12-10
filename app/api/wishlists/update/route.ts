import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { customer_id, item_1, item_2, item_3, verification_code } = body

    // Verify 2FA code first
    if (!verification_code) {
      return NextResponse.json({ error: "Verification code required" }, { status: 400 })
    }

    const supabase = await createClient()

    // Check if verification code is valid
    const { data: twoFaData, error: twoFaError } = await supabase
      .from("two_factor_codes")
      .select("*")
      .eq("customer_id", customer_id)
      .eq("code", verification_code)
      .eq("verified", false)
      .gt("expires_at", new Date().toISOString())
      .single()

    if (twoFaError || !twoFaData) {
      return NextResponse.json({ error: "Invalid or expired verification code" }, { status: 401 })
    }

    // Mark code as verified
    await supabase.from("two_factor_codes").update({ verified: true }).eq("id", twoFaData.id)

    // Update wishlist
    const { data, error } = await supabase
      .from("wishlists")
      .update({ item_1, item_2, item_3, updated_at: new Date().toISOString() })
      .eq("customer_id", customer_id)
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ wishlist: data, message: "Wishlist updated successfully" }, { status: 200 })
  } catch (error) {
    console.error("[v0] Error updating wishlist:", error)
    return NextResponse.json({ error: "Failed to update wishlist" }, { status: 500 })
  }
}

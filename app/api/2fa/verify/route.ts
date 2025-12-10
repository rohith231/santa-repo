import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { customer_id, code } = body

    if (!customer_id || !code) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const supabase = await createClient()

    // Check if code is valid and not expired
    const { data, error } = await supabase
      .from("two_factor_codes")
      .select("*")
      .eq("customer_id", customer_id)
      .eq("code", code)
      .eq("verified", false)
      .gt("expires_at", new Date().toISOString())
      .order("created_at", { ascending: false })
      .limit(1)
      .single()

    if (error || !data) {
      return NextResponse.json({ error: "Invalid or expired code" }, { status: 401 })
    }

    // Mark code as verified
    await supabase.from("two_factor_codes").update({ verified: true }).eq("id", data.id)

    return NextResponse.json({ message: "Code verified successfully", code_id: data.id }, { status: 200 })
  } catch (error) {
    console.error("[v0] Error verifying 2FA code:", error)
    return NextResponse.json({ error: "Failed to verify code" }, { status: 500 })
  }
}

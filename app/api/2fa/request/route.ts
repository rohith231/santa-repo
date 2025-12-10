import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"
import { generateVerificationCode, simulateEmailSend } from "@/lib/utils/two-factor"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { customer_id, email } = body

    if (!customer_id || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const supabase = await createClient()

    // Generate verification code
    const code = generateVerificationCode()

    // Set expiration to 15 minutes from now
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString()

    // Store code in database
    const { data, error } = await supabase
      .from("two_factor_codes")
      .insert([{ customer_id, code, expires_at: expiresAt, verified: false }])
      .select()
      .single()

    if (error) throw error

    // Simulate email sending - logs to browser console
    simulateEmailSend(email, code)

    return NextResponse.json(
      {
        message: "Verification code sent! Check browser console (F12) for the code.",
        expires_in_seconds: 900,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Error requesting 2FA code:", error)
    return NextResponse.json({ error: "Failed to send verification code" }, { status: 500 })
  }
}

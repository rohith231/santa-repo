import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const customerId = request.nextUrl.searchParams.get("customer_id")

    if (!customerId) {
      return NextResponse.json({ error: "Customer ID is required" }, { status: 400 })
    }

    const supabase = await createClient()

    const { data, error } = await supabase.from("gifts_for_santa").select("*").eq("customer_id", customerId).single()

    if (error?.code === "PGRST116") {
      // No rows found - return null which is fine
      return NextResponse.json({ gift: null }, { status: 200 })
    }

    if (error) throw error

    return NextResponse.json({ gift: data }, { status: 200 })
  } catch (error) {
    console.error("[v0] Error fetching gift:", error)
    return NextResponse.json({ error: "Failed to fetch gift" }, { status: 500 })
  }
}

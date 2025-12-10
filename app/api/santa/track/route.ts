import { createClient } from "@/lib/supabase/server"
import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const customerId = request.nextUrl.searchParams.get("customer_id")

    if (!customerId) {
      return NextResponse.json({ error: "Customer ID is required" }, { status: 400 })
    }

    const supabase = await createClient()

    const { data, error } = await supabase
      .from("santa_locations")
      .select("*")
      .eq("customer_id", customerId)
      .single()

    if (error || !data) {
      return NextResponse.json({ error: "Santa location not found" }, { status: 404 })
    }

    return NextResponse.json({ location: data }, { status: 200 })
  } catch (error) {
    console.error("[v0] Error fetching Santa location:", error)
    return NextResponse.json({ error: "Failed to fetch Santa location" }, { status: 500 })
  }
}

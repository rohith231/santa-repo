import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { customer_id } = body

    if (!customer_id) {
      return NextResponse.json({ error: "Customer ID is required" }, { status: 400 })
    }

    const supabase = await createClient()

    const deliveryTime = new Date()
    deliveryTime.setHours(24, 0, 0, 0)

    const { data, error } = await supabase
      .from("santa_locations")
      .update({
        current_city: "North Pole",
        latitude: 90,
        longitude: 0,
        progress_percentage: 0,
        status: "en_route",
        updated_at: new Date().toISOString(),
        estimated_delivery_time: deliveryTime.toISOString(),
      })
      .eq("customer_id", customer_id)
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ location: data, message: "Santa has returned to North Pole!" }, { status: 200 })
  } catch (error) {
    console.error("[v0] Error resetting Santa:", error)
    return NextResponse.json({ error: "Failed to reset Santa location" }, { status: 500 })
  }
}

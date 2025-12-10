import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, street_address, city, state } = body

    // Validation
    if (!email || !street_address || !city || !state) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const supabase = await createClient()

    // Check if customer already exists
    const { data: existing } = await supabase.from("delivery_customers").select("id").eq("email", email).single()

    if (existing) {
      return NextResponse.json({ error: "Customer already exists with this email" }, { status: 409 })
    }

    // Create customer
    const { data, error } = await supabase
      .from("delivery_customers")
      .insert([{ email, street_address, city, state }])
      .select()
      .single()

    if (error) throw error

    // Create empty wishlist
    await supabase.from("wishlists").insert([{ customer_id: data.id, item_1: "", item_2: "", item_3: "" }])

    // Initialize Santa tracking
    const deliveryTime = new Date()
    deliveryTime.setHours(24, 0, 0, 0)

    await supabase.from("santa_locations").insert([
      {
        customer_id: data.id,
        current_city: "North Pole",
        destination_city: city,
        latitude: 90,
        longitude: 0,
        destination_latitude: 40.7128,
        destination_longitude: -74.006,
        progress_percentage: 0,
        status: "en_route",
        estimated_delivery_time: deliveryTime.toISOString(),
      },
    ])

    return NextResponse.json({ customer: data, message: "Customer created successfully" }, { status: 201 })
  } catch (error) {
    console.error("[v0] Error creating customer:", error)
    return NextResponse.json({ error: "Failed to create customer" }, { status: 500 })
  }
}

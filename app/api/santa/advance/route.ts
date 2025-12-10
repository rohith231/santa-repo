import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"
import { getSantaRoute, interpolatePosition } from "@/lib/utils/santa-routing"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { customer_id } = body

    if (!customer_id) {
      return NextResponse.json({ error: "Customer ID is required" }, { status: 400 })
    }

    const supabase = await createClient()

    // Get current location
    const { data: currentLocation, error: fetchError } = await supabase
      .from("santa_locations")
      .select("*")
      .eq("customer_id", customer_id)
      .single()

    if (fetchError || !currentLocation) {
      return NextResponse.json({ error: "Location not found" }, { status: 404 })
    }

    if (currentLocation.status === "delivered") {
      return NextResponse.json({ location: currentLocation, message: "Gifts already delivered!" }, { status: 200 })
    }

    // Get the route
    const route = getSantaRoute(currentLocation.destination_city)

    // Find current city index
    let currentCityIndex = route.findIndex((city) => city.name === currentLocation.current_city)
    if (currentCityIndex === -1) currentCityIndex = 0

    // Calculate progress
    const newProgress = Math.min(currentLocation.progress_percentage + 15, 100)

    let newCity = currentLocation.current_city
    let newLat = currentLocation.latitude
    let newLon = currentLocation.longitude
    let newStatus = "en_route"

    if (newProgress >= 100) {
      // Arrived at destination
      newCity = currentLocation.destination_city
      newLat = currentLocation.destination_latitude
      newLon = currentLocation.destination_longitude
      newStatus = "delivered"
    } else if (newProgress > 0) {
      // Find next city based on progress
      const segmentIndex = Math.floor((newProgress / 100) * (route.length - 1))
      if (segmentIndex < route.length) {
        newCity = route[segmentIndex].name
        const segmentProgress = (newProgress % (100 / (route.length - 1))) / (100 / (route.length - 1))
        const pos = interpolatePosition(
          route[segmentIndex],
          route[Math.min(segmentIndex + 1, route.length - 1)],
          segmentProgress,
        )
        newLat = pos.lat
        newLon = pos.lon
      }
    }

    // Update location
    const { data: updated, error: updateError } = await supabase
      .from("santa_locations")
      .update({
        current_city: newCity,
        latitude: newLat,
        longitude: newLon,
        progress_percentage: newProgress,
        status: newStatus,
        updated_at: new Date().toISOString(),
      })
      .eq("customer_id", customer_id)
      .select()
      .single()

    if (updateError) throw updateError

    return NextResponse.json({ location: updated }, { status: 200 })
  } catch (error) {
    console.error("[v0] Error advancing Santa:", error)
    return NextResponse.json({ error: "Failed to advance Santa location" }, { status: 500 })
  }
}

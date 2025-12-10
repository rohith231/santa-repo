// City coordinates and delivery order
const CITIES = [
  { name: "North Pole", lat: 90, lon: 0 },
  { name: "Moscow", lat: 55.7558, lon: 37.6173 },
  { name: "Cairo", lat: 30.0444, lon: 31.2357 },
  { name: "Dubai", lat: 25.2048, lon: 55.2708 },
  { name: "Tokyo", lat: 35.6762, lon: 139.6503 },
  { name: "Sydney", lat: -33.8688, lon: 151.2093 },
  { name: "Los Angeles", lat: 34.0522, lon: -118.2437 },
  { name: "New York", lat: 40.7128, lon: -74.006 },
]

export interface SantaStop {
  name: string
  latitude: number
  longitude: number
}

export function getSantaRoute(destinationCity: string): SantaStop[] {
  // Find destination in our cities
  const destination = CITIES.find((c) => c.name.toLowerCase() === destinationCity.toLowerCase())

  if (!destination) {
    // Default to New York if city not found
    return CITIES.slice(0, -1)
  }

  // Return route from North Pole to destination
  const stopIndex = CITIES.findIndex((c) => c.name === destination.name)
  if (stopIndex === -1) {
    return CITIES.slice(0, -1)
  }

  return CITIES.slice(0, stopIndex + 1)
}

export function interpolatePosition(
  from: { lat: number; lon: number },
  to: { lat: number; lon: number },
  progress: number, // 0 to 1
): { lat: number; lon: number } {
  return {
    lat: from.lat + (to.lat - from.lat) * progress,
    lon: from.lon + (to.lon - from.lon) * progress,
  }
}

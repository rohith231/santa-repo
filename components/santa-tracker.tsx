"use client"

import { useState, useEffect } from "react"
import GiftSelection from "./gift-selection"

interface SantaTrackerProps {
  userData: {
    id: string
    address: string
    city: string
    state: string
    wishlist: string[]
    giftForSanta: "milk" | "cookies" | null
  }
  onEditWishlist: () => void
  onGiftSelection: (gift: "milk" | "cookies") => void
}

interface SantaLocation {
  current_city: string
  destination_city: string
  latitude: number
  longitude: number
  progress_percentage: number
  status: "en_route" | "delivered" | "waiting"
}

const CHRISTMAS_CITIES = [
  { city: "Tokyo", state: "Japan", country: "Japan" },
  { city: "Sydney", state: "NSW", country: "Australia" },
  { city: "Dubai", state: "Dubai", country: "UAE" },
  { city: "London", state: "England", country: "UK" },
  { city: "Paris", state: "Île-de-France", country: "France" },
  { city: "Berlin", state: "Berlin", country: "Germany" },
  { city: "New York", state: "NY", country: "USA" },
  { city: "Toronto", state: "ON", country: "Canada" },
  { city: "Mexico City", state: "CDMX", country: "Mexico" },
]

export default function SantaTracker({ userData, onEditWishlist, onGiftSelection }: SantaTrackerProps) {
  const [santaLocation, setSantaLocation] = useState<SantaLocation | null>(null)
  const [isTracking, setIsTracking] = useState(false)
  const [showGiftSelection, setShowGiftSelection] = useState(!userData.giftForSanta)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadSantaLocation = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const response = await fetch(`/api/santa/track?customer_id=${userData.id}`)

        if (response.ok) {
          const { location } = await response.json()
          setSantaLocation(location)
        }
      } catch (err) {
        console.error("[v0] Error loading Santa location:", err)
        setError("Failed to load Santa's location")
      } finally {
        setIsLoading(false)
      }
    }

    loadSantaLocation()
  }, [userData.id])

  useEffect(() => {
    if (!isTracking || !santaLocation) return

    const interval = setInterval(async () => {
      try {
        const response = await fetch("/api/santa/advance", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ customer_id: userData.id }),
        })

        if (response.ok) {
          const { location } = await response.json()
          setSantaLocation(location)

          if (location.status === "delivered") {
            setIsTracking(false)
            console.log("[v0] Santa has arrived at destination!")
          }
        }
      } catch (err) {
        console.error("[v0] Error advancing Santa:", err)
      }
    }, 2000)

    return () => clearInterval(interval)
  }, [isTracking, userData.id])

  const handleResetSanta = async () => {
    try {
      const response = await fetch("/api/santa/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer_id: userData.id }),
      })

      if (response.ok) {
        const { location } = await response.json()
        setSantaLocation(location)
        setIsTracking(false)
      }
    } catch (err) {
      console.error("[v0] Error resetting Santa:", err)
      setError("Failed to reset Santa's location")
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
          <p className="mt-4 text-gray-600">Loading Santa's location...</p>
        </div>
      </div>
    )
  }

  if (!santaLocation) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-red-700">
        Error loading Santa's location. Please refresh the page.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main tracking card */}
      <div className="lg:col-span-2 space-y-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-red-200 festive-card">
          <h2 className="text-4xl font-bold text-red-600 mb-2">🎅 Santa's Location</h2>
          <p className="text-gray-600 mb-8">
            Delivering to:{" "}
            <span className="font-bold text-green-700">
              {userData.city}, {userData.state}
            </span>
          </p>

          <div className="mb-8 p-6 bg-gradient-to-r from-red-50 to-green-50 rounded-xl border-2 border-yellow-200">
            <p className="text-2xl font-bold text-gray-800 mb-4">
              {santaLocation.current_city}, {santaLocation.destination_city}
            </p>

            {santaLocation.status === "delivered" ? (
              <p className="text-gray-600 mb-6 text-lg">
                Santa has arrived at your home! Leave out your gift and go to sleep!
              </p>
            ) : (
              <p className="text-gray-600 mb-6 text-lg">
                Santa is delivering presents in {santaLocation.current_city}... Next stop: {userData.city}!
              </p>
            )}

            {/* Progress bar */}
            <div className="w-full bg-gray-200 rounded-full h-4 mb-4 overflow-hidden">
              <div
                className="bg-gradient-to-r from-red-500 to-green-500 h-full transition-all duration-500"
                style={{ width: `${santaLocation.progress_percentage}%` }}
              />
            </div>
            <p className="text-sm text-gray-600 font-mono">
              {santaLocation.progress_percentage}% of the way around the world
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>
          )}

          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => setIsTracking(!isTracking)}
              className={`flex-1 min-w-[140px] font-bold py-3 px-6 rounded-lg transition shadow-lg text-white ${
                isTracking
                  ? "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800"
                  : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
              }`}
            >
              {isTracking ? "Stop Tracking" : "Start Tracking"}
            </button>

            <button
              onClick={handleResetSanta}
              className="flex-1 min-w-[140px] bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-bold py-3 px-6 rounded-lg transition shadow-lg"
            >
              Reset Santa
            </button>

            <button
              onClick={onEditWishlist}
              className="flex-1 min-w-[140px] bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold py-3 px-6 rounded-lg transition shadow-lg"
            >
              Edit Wishlist
            </button>
          </div>
        </div>

        {/* Wishlist display */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-green-200 festive-card">
          <h3 className="text-2xl font-bold text-green-700 mb-6">Your Wishlist</h3>
          <div className="space-y-3">
            {userData.wishlist.map(
              (wish, idx) =>
                wish && (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-yellow-50 rounded-lg border-l-4 border-green-500"
                  >
                    <span className="text-3xl">{["🎮", "🚀", "📚"][idx]}</span>
                    <div>
                      <p className="font-bold text-gray-800">Item {idx + 1}</p>
                      <p className="text-gray-600">{wish}</p>
                    </div>
                  </div>
                ),
            )}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-8">
        {/* Gift selection */}
        {showGiftSelection ? (
          <GiftSelection
            onSelect={(gift) => {
              onGiftSelection(gift)
              setShowGiftSelection(false)
            }}
          />
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-yellow-200 festive-card">
            <h3 className="text-2xl font-bold text-yellow-600 mb-4">Gift for Santa</h3>
            <div className="text-center">
              <p className="text-5xl mb-4">
                {userData.giftForSanta === "milk" ? "🥛" : userData.giftForSanta === "cookies" ? "🍪" : "?"}
              </p>
              <p className="font-bold text-lg text-gray-700 mb-4">
                {userData.giftForSanta
                  ? userData.giftForSanta.charAt(0).toUpperCase() + userData.giftForSanta.slice(1)
                  : "Not selected"}
              </p>
              <button
                onClick={() => setShowGiftSelection(true)}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-lg transition"
              >
                Change
              </button>
            </div>
          </div>
        )}

        {/* Address summary */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-blue-200 festive-card">
          <h3 className="text-2xl font-bold text-blue-600 mb-4">Delivery Address</h3>
          <div className="text-sm text-gray-700 space-y-2">
            <p className="font-bold">{userData.address}</p>
            <p>
              {userData.city}, {userData.state}
            </p>
            <p className="text-gray-500 text-xs mt-4">Santa will arrive by Christmas morning! 🎄</p>
          </div>
        </div>
      </div>
    </div>
  )
}

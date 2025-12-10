"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import AddressForm from "@/components/address-form"
import WishlistManager from "@/components/wishlist-manager"
import SantaTracker from "@/components/santa-tracker"

type AppPage = "home" | "wishlist" | "tracking" | "edit"

interface UserData {
  id: string
  email: string
  address: string
  city: string
  state: string
  wishlist: string[]
  giftForSanta: "milk" | "cookies" | null
  authenticated: boolean
}

export default function Home() {
  const [currentPage, setCurrentPage] = useState<AppPage>("home")
  const [userData, setUserData] = useState<UserData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load customer data from localStorage or backend
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const savedEmail = localStorage.getItem("santa4you-email")
        if (savedEmail) {
          // Fetch from backend
          const customerRes = await fetch(`/api/customers/get?email=${encodeURIComponent(savedEmail)}`)
          if (customerRes.ok) {
            const { customer } = await customerRes.json()

            // Fetch wishlist
            const wishlistRes = await fetch(`/api/wishlists/get?customer_id=${customer.id}`)
            const { wishlist } = await wishlistRes.json()

            // Fetch gift selection
            const giftRes = await fetch(`/api/gifts/get?customer_id=${customer.id}`)
            const giftData = await giftRes.json()

            setUserData({
              id: customer.id,
              email: customer.email,
              address: customer.street_address,
              city: customer.city,
              state: customer.state,
              wishlist: [wishlist?.item_1 || "", wishlist?.item_2 || "", wishlist?.item_3 || ""],
              giftForSanta: giftData?.gift?.gift_type || null,
              authenticated: true,
            })
            setCurrentPage("tracking")
          }
        }
      } catch (err) {
        console.error("[v0] Error loading user data:", err)
      } finally {
        setIsLoading(false)
      }
    }

    loadUserData()
  }, [])

  const handleAddressSubmit = async (address: string, city: string, state: string) => {
    try {
      setError(null)
      const email = `user-${Date.now()}@santa4you.local`

      const res = await fetch("/api/customers/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, street_address: address, city, state }),
      })

      if (!res.ok) {
        const { error } = await res.json()
        throw new Error(error || "Failed to create customer")
      }

      const { customer } = await res.json()
      localStorage.setItem("santa4you-email", email)

      setUserData({
        id: customer.id,
        email,
        address,
        city,
        state,
        wishlist: ["", "", ""],
        giftForSanta: null,
        authenticated: true,
      })

      setCurrentPage("wishlist")
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to create customer"
      setError(message)
      console.error("[v0] Error creating customer:", err)
    }
  }

  const handleWishlistSubmit = async (wishlist: string[]) => {
    if (!userData) return
    try {
      setError(null)
      // Just update local state for now, will be saved after 2FA
      setUserData((prev) => (prev ? { ...prev, wishlist } : null))
      setCurrentPage("tracking")
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to update wishlist"
      setError(message)
    }
  }

  const handleEditWishlist = () => {
    setCurrentPage("edit")
  }

  const handleGiftSelection = async (gift: "milk" | "cookies") => {
    if (!userData) return
    try {
      const res = await fetch("/api/gifts/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer_id: userData.id, gift_type: gift }),
      })

      if (res.ok) {
        setUserData((prev) => (prev ? { ...prev, giftForSanta: gift } : null))
      }
    } catch (err) {
      console.error("[v0] Error updating gift:", err)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white overflow-hidden">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />

      {error && (
        <div className="max-w-4xl mx-auto px-4 py-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      {currentPage === "home" && <Hero onGetStarted={() => setCurrentPage("home")} />}

      {currentPage === "home" && (
        <div className="max-w-4xl mx-auto px-4 py-12">
          <AddressForm onSubmit={handleAddressSubmit} />
        </div>
      )}

      {currentPage === "wishlist" && userData && (
        <div className="max-w-4xl mx-auto px-4 py-12">
          <WishlistManager initialWishlist={userData.wishlist} onSubmit={handleWishlistSubmit} />
        </div>
      )}

      {currentPage === "tracking" && userData && (
        <div className="max-w-6xl mx-auto px-4 py-12">
          <SantaTracker userData={userData} onEditWishlist={handleEditWishlist} onGiftSelection={handleGiftSelection} />
        </div>
      )}

      {currentPage === "edit" && userData && (
        <div className="max-w-4xl mx-auto px-4 py-12">
          <WishlistManager
            initialWishlist={userData.wishlist}
            onSubmit={handleWishlistSubmit}
            isEditing={true}
            address={userData.address}
            customerId={userData.id}
          />
        </div>
      )}

      {isLoading && (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        </div>
      )}
    </main>
  )
}

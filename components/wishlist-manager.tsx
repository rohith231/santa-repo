"use client"

import type React from "react"

import { useState } from "react"
import TwoFactorAuth from "./two-factor-auth"

interface WishlistManagerProps {
  initialWishlist: string[]
  onSubmit: (wishlist: string[]) => void
  isEditing?: boolean
  address?: string
  customerId?: string
}

export default function WishlistManager({
  initialWishlist,
  onSubmit,
  isEditing = false,
  address = "",
  customerId = "",
}: WishlistManagerProps) {
  const [wishlist, setWishlist] = useState(initialWishlist)
  const [showTwoFA, setShowTwoFA] = useState(false)
  const [temporaryWishlist, setTemporaryWishlist] = useState<string[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleWishChange = (index: number, value: string) => {
    const newWishlist = [...wishlist]
    newWishlist[index] = value
    setWishlist(newWishlist)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    // Validate that at least one wish is filled
    if (!wishlist.some((w) => w.trim())) {
      setError("Please enter at least one Christmas wish!")
      return
    }

    if (isEditing) {
      if (!customerId) {
        setError("Customer ID is missing")
        return
      }
      setTemporaryWishlist(wishlist)
      setShowTwoFA(true)
    } else {
      onSubmit(wishlist)
    }
  }

  const handle2FASuccess = async (verificationCode: string) => {
    if (!temporaryWishlist || !customerId) return

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/wishlists/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_id: customerId,
          item_1: temporaryWishlist[0],
          item_2: temporaryWishlist[1],
          item_3: temporaryWishlist[2],
          verification_code: verificationCode,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to update wishlist")
      }

      console.log("[v0] Wishlist updated successfully")
      onSubmit(temporaryWishlist)
      setShowTwoFA(false)
      setTemporaryWishlist(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to update wishlist"
      setError(message)
      console.error("[v0] Error updating wishlist:", err)
    } finally {
      setIsLoading(false)
    }
  }

  if (showTwoFA) {
    return (
      <TwoFactorAuth
        address={address}
        customerId={customerId}
        onSuccess={handle2FASuccess}
        onCancel={() => setShowTwoFA(false)}
      />
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-yellow-200">
      <h2 className="text-4xl font-bold text-red-600 mb-2">
        {isEditing ? "Edit Your" : "Create Your"} Christmas Wishlist
      </h2>
      <p className="text-gray-600 mb-8">
        {isEditing ? "Update your wishes" : "Tell Santa what you want"} - You can choose 3 items
      </p>

      {error && <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-6">
        {[0, 1, 2].map((index) => (
          <div key={index}>
            <label className="block text-sm font-bold text-gray-700 mb-2">Wish #{index + 1}</label>
            <input
              type="text"
              value={wishlist[index]}
              onChange={(e) => handleWishChange(index, e.target.value)}
              placeholder={`e.g., ${["Video Game Console", "Bicycle", "Book Series"][index]}`}
              className="w-full px-4 py-3 border-2 border-yellow-300 rounded-lg font-medium transition focus:border-red-500 focus:bg-yellow-50"
              maxLength={100}
              disabled={isLoading}
            />
            <p className="text-gray-500 text-xs mt-1">{wishlist[index].length}/100 characters</p>
          </div>
        ))}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:opacity-50 text-white font-bold py-3 px-6 rounded-lg text-lg transition shadow-lg"
        >
          {isLoading ? "Updating..." : isEditing ? "Update Wishlist (2FA Required)" : "Confirm Wishlist"}
        </button>
      </form>
    </div>
  )
}

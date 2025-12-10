"use client"

import type React from "react"

import { useState } from "react"

const US_STATES = [
  "AL",
  "AK",
  "AZ",
  "AR",
  "CA",
  "CO",
  "CT",
  "DE",
  "FL",
  "GA",
  "HI",
  "ID",
  "IL",
  "IN",
  "IA",
  "KS",
  "KY",
  "LA",
  "ME",
  "MD",
  "MA",
  "MI",
  "MN",
  "MS",
  "MO",
  "MT",
  "NE",
  "NV",
  "NH",
  "NJ",
  "NM",
  "NY",
  "NC",
  "ND",
  "OH",
  "OK",
  "OR",
  "PA",
  "RI",
  "SC",
  "SD",
  "TN",
  "TX",
  "UT",
  "VT",
  "VA",
  "WA",
  "WV",
  "WI",
  "WY",
]

interface AddressFormProps {
  onSubmit: (address: string, city: string, state: string) => void
}

export default function AddressForm({ onSubmit }: AddressFormProps) {
  const [address, setAddress] = useState("")
  const [city, setCity] = useState("")
  const [state, setState] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!address.trim()) {
      newErrors.address = "Street address is required"
    } else if (address.trim().length < 5) {
      newErrors.address = "Please enter a valid street address"
    }

    if (!city.trim()) {
      newErrors.city = "City is required"
    } else if (city.trim().length < 2) {
      newErrors.city = "City name is too short"
    }

    if (!state) {
      newErrors.state = "State is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(address, city, state)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-green-200">
      <h2 className="text-4xl font-bold text-red-600 mb-2">Your Address</h2>
      <p className="text-gray-600 mb-8">Santa needs to know where to deliver your gifts! 🏠</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Street Address *</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="e.g., 123 Maple Street"
            className={`w-full px-4 py-3 border-2 rounded-lg font-medium transition ${
              errors.address ? "border-red-500 bg-red-50" : "border-green-300 focus:border-red-500 focus:bg-white"
            }`}
          />
          {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">City *</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g., Springfield"
              className={`w-full px-4 py-3 border-2 rounded-lg font-medium transition ${
                errors.city ? "border-red-500 bg-red-50" : "border-green-300 focus:border-red-500 focus:bg-white"
              }`}
            />
            {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">State *</label>
            <select
              value={state}
              onChange={(e) => setState(e.target.value)}
              className={`w-full px-4 py-3 border-2 rounded-lg font-medium transition ${
                errors.state ? "border-red-500 bg-red-50" : "border-green-300 focus:border-red-500 focus:bg-white"
              }`}
            >
              <option value="">Select State</option>
              {US_STATES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-3 px-6 rounded-lg text-lg transition shadow-lg"
        >
          Continue to Wishlist 🎁
        </button>
      </form>
    </div>
  )
}

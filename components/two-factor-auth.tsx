"use client"

import { useState } from "react"

interface TwoFactorAuthProps {
  address: string
  customerId: string
  onSuccess: (verificationCode: string) => void
  onCancel: () => void
}

export default function TwoFactorAuth({ address, customerId, onSuccess, onCancel }: TwoFactorAuthProps) {
  const [code, setCode] = useState("")
  const [step, setStep] = useState<"request" | "verify">("request")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleRequestCode = async () => {
    setLoading(true)
    setError("")
    setSuccess("")

    try {
      const response = await fetch("/api/2fa/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer_id: customerId, email: address }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to send verification code")
      }

      const data = await response.json()
      setSuccess(data.message)
      setStep("verify")
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to send verification code"
      setError(message)
      console.error("[v0] Error requesting 2FA code:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyCode = async () => {
    setError("")

    if (!code.trim()) {
      setError("Please enter a verification code")
      return
    }

    setLoading(true)

    try {
      const response = await fetch("/api/2fa/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer_id: customerId, code }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Invalid code")
      }

      setSuccess("Code verified successfully!")
      setTimeout(() => {
        onSuccess(code)
      }, 500)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Invalid code"
      setError(message)
      setCode("")
      console.error("[v0] Error verifying code:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-purple-300 max-w-md mx-auto">
      <h2 className="text-3xl font-bold text-red-600 mb-4">Secure Your Changes</h2>
      <p className="text-gray-600 mb-6">
        We'll send a verification code to <span className="font-bold">{address}</span> to confirm changes to your
        wishlist.
      </p>

      {step === "request" ? (
        <div className="space-y-4">
          <button
            onClick={handleRequestCode}
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 disabled:opacity-50 text-white font-bold py-3 px-6 rounded-lg transition shadow-lg"
          >
            {loading ? "Sending..." : "Send Verification Code"}
          </button>

          <button
            onClick={onCancel}
            disabled={loading}
            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition disabled:opacity-50"
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Enter 6-digit code:</label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="000000"
              maxLength={6}
              disabled={loading}
              className="w-full px-4 py-3 border-2 border-purple-300 rounded-lg font-mono text-center text-2xl tracking-widest transition focus:border-red-500 focus:bg-purple-50 disabled:opacity-50"
            />
          </div>

          <button
            onClick={handleVerifyCode}
            disabled={loading || code.length < 6}
            className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 disabled:opacity-50 text-white font-bold py-3 px-6 rounded-lg transition shadow-lg"
          >
            {loading ? "Verifying..." : "Verify Code"}
          </button>

          <button
            onClick={onCancel}
            disabled={loading}
            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition disabled:opacity-50"
          >
            Cancel
          </button>
        </div>
      )}

      {error && (
        <div className="mt-4 p-3 bg-red-100 border-2 border-red-400 rounded-lg text-red-700 font-semibold text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="mt-4 p-3 bg-green-100 border-2 border-green-400 rounded-lg text-green-700 font-semibold text-sm">
          {success}
        </div>
      )}
    </div>
  )
}

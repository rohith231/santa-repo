"use client"

interface GiftSelectionProps {
  onSelect: (gift: "milk" | "cookies") => void
}

export default function GiftSelection({ onSelect }: GiftSelectionProps) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-yellow-200">
      <h3 className="text-2xl font-bold text-red-600 mb-6">Gift for Santa 🎄</h3>
      <p className="text-gray-600 mb-8">What will you leave out for Santa on Christmas Eve?</p>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => onSelect("milk")}
          className="flex flex-col items-center justify-center p-6 bg-gradient-to-b from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 rounded-xl border-2 border-blue-300 transition transform hover:scale-105"
        >
          <span className="text-5xl mb-2">🥛</span>
          <span className="font-bold text-gray-800">Milk</span>
        </button>

        <button
          onClick={() => onSelect("cookies")}
          className="flex flex-col items-center justify-center p-6 bg-gradient-to-b from-yellow-50 to-yellow-100 hover:from-yellow-100 hover:to-yellow-200 rounded-xl border-2 border-yellow-300 transition transform hover:scale-105"
        >
          <span className="text-5xl mb-2">🍪</span>
          <span className="font-bold text-gray-800">Cookies</span>
        </button>
      </div>
    </div>
  )
}

"use client"

export default function Hero({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <div className="relative bg-gradient-to-b from-red-50 to-green-50 py-20 px-4 text-center overflow-hidden">
      {/* Snowflake decorations */}
      <div className="absolute top-10 left-10 text-4xl opacity-50 animate-bounce">❄️</div>
      <div className="absolute top-20 right-20 text-3xl opacity-40 animate-pulse">✨</div>
      <div className="absolute bottom-10 left-1/4 text-5xl opacity-30 animate-bounce">🎄</div>

      <h2 className="text-5xl md:text-6xl font-bold text-red-600 mb-4 animate-pulse">Ho Ho Ho!</h2>
      <p className="text-xl md:text-2xl text-green-700 mb-8 max-w-2xl mx-auto">
        Welcome to Santa4You - The official Christmas delivery tracking service! 🎁
      </p>
      <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
        Tell us your Christmas wishes, and we'll track Santa's journey to your home in real-time. Don't forget to leave
        out some milk or cookies!
      </p>

      <button
        onClick={onGetStarted}
        className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 px-8 rounded-lg text-lg transition shadow-lg"
      >
        Start Your Christmas Journey 🎅
      </button>
    </div>
  )
}

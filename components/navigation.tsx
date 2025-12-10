"use client"

interface NavigationProps {
  currentPage: string
  onNavigate: (page: string) => void
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  return (
    <nav className="bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate("home")}>
          <span className="text-2xl">🎅</span>
          <div>
            <h1 className="font-bold text-2xl">Santa4You</h1>
            <p className="text-red-100 text-xs">Christmas Delivery Tracking</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <button
            onClick={() => onNavigate("home")}
            className={`transition ${currentPage === "home" ? "opacity-100 font-bold" : "opacity-75 hover:opacity-100"}`}
          >
            Home
          </button>
          <button
            onClick={() => onNavigate("tracking")}
            className={`transition ${currentPage === "tracking" ? "opacity-100 font-bold" : "opacity-75 hover:opacity-100"}`}
          >
            Track
          </button>
        </div>
      </div>
    </nav>
  )
}

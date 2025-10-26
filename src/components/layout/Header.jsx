"use client"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { useState } from "react"
import { useAuth } from "../../context/AuthContext"
import Toast from "../common/Toast"

export default function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const { currentUser, logout } = useAuth()
  const [showDropdown, setShowDropdown] = useState(false)
  const [toast, setToast] = useState(null)

  const getInitials = (name) => {
    if (!name) return ""
    const parts = name.trim().split(" ")
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    }
    return name.substring(0, 2).toUpperCase()
  }

  const handleLogout = () => {
  setShowDropdown(false)
  logout()
  setToast({ type: "success", message: "Logged out successfully!" })
  setTimeout(() => navigate("/"), 1500)  
}

  const handleDashboard = () => {
    setShowDropdown(false)
    navigate("/dashboard")
  }

  return (
    <>
      <header className="bg-white/10 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1440px] mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <span className="text-white font-bold text-xl hidden sm:inline">Ticketly</span>
          </Link>

          <nav className="flex items-center gap-8">
            {!currentUser ? (
              <>
                <Link
                  to="/"
                  className={`text-white/70 hover:text-white transition-colors ${location.pathname === "/" ? "text-white font-semibold" : ""}`}
                >
                  Home
                </Link>
                <Link to="/login" className="text-white/70 hover:text-white transition-colors">
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/dashboard"
                  className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors font-medium"
                >
                  Dashboard
                </Link>

                <div className="relative">
                  <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="w-10 h-10 bg-primary-500 hover:bg-primary-600 text-white rounded-full flex items-center justify-center font-bold transition-colors"
                    title={currentUser.name}
                  >
                    {getInitials(currentUser.name)}
                  </button>

                  {/* Dropdown menu */}
                  {showDropdown && (
                    <div className="absolute right-0 mt-2 w-48 bg-white/95 backdrop-blur-md rounded-lg shadow-lg border border-white/20 overflow-hidden">
                      <div className="px-4 py-3 border-b border-white/10">
                        <p className="text-gray-800 font-semibold text-sm">{currentUser.name}</p>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-gray-800 hover:bg-primary-100 transition-colors text-sm"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </nav>
        </div>
      </header>
      {toast && <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />}
    </>
  )
}

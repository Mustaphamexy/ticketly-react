"use client"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import { useAuth } from "../context/AuthContext"

export default function Landing() {
  const navigate = useNavigate()
  const { currentUser } = useAuth()


  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
        viewBox="0 0 1200 600"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id="wave" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
            <path d="M0,60 Q30,30 60,60 T120,60" stroke="white" strokeWidth="2" fill="none" opacity="0.5" />
          </pattern>
        </defs>
        <rect width="1200" height="600" fill="url(#wave)" />
        <path d="M0,300 Q300,250 600,300 T1200,300 L1200,600 L0,600 Z" fill="white" opacity="0.05" />
      </svg>

      <Header />

      <main className="flex-1 flex items-center justify-center px-4 py-20 relative z-10">
        <div className="max-w-[1440px] w-full mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Decorative element */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative w-full max-w-md h-96">
                {/* Decorative circles */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>

                {/* Main card with shadow */}
                <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/20 h-full flex flex-col justify-center">
                  <div className="text-white">
                    <h3 className="text-2xl font-bold mb-4">Manage Events</h3>
                    <p className="text-white/80 mb-6">Streamline your ticket management with our powerful platform.</p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-primary-400 rounded-full"></div>
                        <span className="text-sm">Real-time ticket tracking</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-primary-400 rounded-full"></div>
                        <span className="text-sm">Secure authentication</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-primary-400 rounded-full"></div>
                        <span className="text-sm">Easy ticket management</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side - Hero content */}
            <div className="text-white space-y-8">
              <div>
                <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">Ticketly</h1>
                <p className="text-xl text-white/90 mb-8 leading-relaxed">
                  Your all-in-one ticket management solution. Create, manage, and track tickets with ease. Experience
                  seamless event ticketing like never before.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate(currentUser ? "/dashboard" : "/signup")}
                  className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  {currentUser ? "Go to Dashboard" : "Get Started"}
                </button>
                {!currentUser && (
                  <button
                    onClick={() => navigate("/login")}
                    className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300"
                  >
                    Login
                  </button>
                )}
              </div>

              {/* Stats section */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/20">
                <div>
                  <p className="text-3xl font-bold">10K+</p>
                  <p className="text-white/70 text-sm">Active Users</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">50K+</p>
                  <p className="text-white/70 text-sm">Tickets Managed</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">99%</p>
                  <p className="text-white/70 text-sm">Uptime</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

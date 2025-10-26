"use client"

import { useEffect } from "react"
import { FaCheck } from "react-icons/fa6"
import { FiX } from "react-icons/fi"
import { FiInfo } from "react-icons/fi"

export default function Toast({ type, message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  const bgColor = type === "success" ? "bg-green-500" : type === "error" ? "bg-red-500" : "bg-blue-500"

  const renderIcon = () => {
    switch (type) {
      case "success":
        return <FaCheck className="text-xl" />
      case "error":
        return <FiX className="text-xl" />
      default:
        return <FiInfo className="text-xl" />
    }
  }

  return (
    <div
      className={`fixed top-14 right-4 ${bgColor} z-50 text-white px-6 py-4 rounded-lg shadow-2xl animate-fade-in flex items-center gap-3 max-w-sm`}
      role="alert"
      aria-live="polite"
    >
      {renderIcon()}
      <span className="font-medium">{message}</span>
    </div>
  )
}

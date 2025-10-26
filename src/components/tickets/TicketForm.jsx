"use client"

import { useState, useEffect } from "react"

export default function TicketForm({ onSubmit, initialData }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
    category: "general",
    status: "open",
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title,
        description: initialData.description,
        priority: initialData.priority,
        category: initialData.category,
        status: initialData.status || "open",
      })
    }
  }, [initialData])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.title.trim()) {
      newErrors.title = "Title is required"
    }
    if (!formData.description.trim()) {
      newErrors.description = "Description is required"
    }
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateForm()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    onSubmit(formData)
    setFormData({ title: "", description: "", priority: "medium", category: "general", status: "open" })
    setErrors({})
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-white font-medium mb-2">Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`w-full px-4 py-2 rounded-lg bg-white/10 border ${
            errors.title ? "border-red-400" : "border-white/20"
          } text-white placeholder-white/50 focus:outline-none focus:border-primary-400`}
          placeholder="Ticket title"
        />
        {errors.title && <p className="text-red-300 text-sm mt-1">{errors.title}</p>}
      </div>

      <div>
        <label className="block text-white font-medium mb-2">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className={`w-full px-4 py-2 rounded-lg bg-white/10 border ${
            errors.description ? "border-red-400" : "border-white/20"
          } text-white placeholder-white/50 focus:outline-none focus:border-primary-400`}
          rows="4"
          placeholder="Describe your ticket"
        />
        {errors.description && <p className="text-red-300 text-sm mt-1">{errors.description}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-white font-medium mb-2">Priority</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg bg-transparent border border-white/20 text-white focus:outline-none focus:border-primary-400"
          >
            <option value="low" className="text-black">
              Low
            </option>
            <option value="medium" className="text-black">
              Medium
            </option>
            <option value="high" className="text-black">
              High
            </option>
          </select>
        </div>

        <div>
          <label className="block text-white font-medium mb-2">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg bg-transparent border border-white/20 text-white focus:outline-none focus:border-primary-400"
          >
            <option value="general" className="text-black">
              General
            </option>
            <option value="bug" className="text-black">
              Bug
            </option>
            <option value="feature" className="text-black">
              Feature
            </option>
            <option value="support" className="text-black">
              Support
            </option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-white font-medium mb-2">Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-transparent border border-white/20 text-white focus:outline-none focus:border-primary-400"
        >
          <option value="open" className="text-black">
            Open
          </option>
          <option value="in_progress" className="text-black">
            In Progress
          </option>
          <option value="closed" className="text-black">
            Closed
          </option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full py-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition-all duration-300"
      >
        {initialData ? "Update Ticket" : "Create Ticket"}
      </button>
    </form>
  )
}

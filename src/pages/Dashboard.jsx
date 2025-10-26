"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import TicketList from "../components/tickets/TicketList"
import TicketForm from "../components/tickets/TicketForm"
import Toast from "../components/common/Toast"
import { useAuth } from "../context/AuthContext"
import ConfirmationModal from "../components/common/Modal"

export default function Dashboard() {
  const navigate = useNavigate()
  const { currentUser } = useAuth()
  const [tickets, setTickets] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingTicket, setEditingTicket] = useState(null)
  const [toast, setToast] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, ticketId: null })

  useEffect(() => {
    if (currentUser) {
      const savedTickets = JSON.parse(localStorage.getItem(`ticketapp_session_${currentUser.id}`) || "[]")
      setTickets(savedTickets)
    }
  }, [currentUser])

  const handleAddTicket = (ticketData) => {
    const newTicket = {
      id: Date.now(),
      ...ticketData,
      createdAt: new Date().toISOString(),
    }
    const updatedTickets = [...tickets, newTicket]
    setTickets(updatedTickets)
    localStorage.setItem(`ticketapp_session_${currentUser.id}`, JSON.stringify(updatedTickets))
    setShowForm(false)
    setToast({ type: "success", message: "Ticket created successfully!" })
  }

  const handleUpdateTicket = (ticketData) => {
    const updatedTickets = tickets.map((t) => (t.id === editingTicket.id ? { ...t, ...ticketData } : t))
    setTickets(updatedTickets)
    localStorage.setItem(`ticketapp_session_${currentUser.id}`, JSON.stringify(updatedTickets))
    setEditingTicket(null)
    setShowForm(false)
    setToast({ type: "success", message: "Ticket updated successfully!" })
  }

  const handleDeleteTicket = (id) => {
    setDeleteConfirm({ isOpen: true, ticketId: id })
  }

  const confirmDelete = () => {
    const updatedTickets = tickets.filter((t) => t.id !== deleteConfirm.ticketId)
    setTickets(updatedTickets)
    localStorage.setItem(`ticketapp_session_${currentUser.id}`, JSON.stringify(updatedTickets))
    setToast({ type: "success", message: "Ticket deleted successfully!" })
    setDeleteConfirm({ isOpen: false, ticketId: null })
  }

  if (!currentUser) return null

  const stats = {
    total: tickets.length,
    open: tickets.filter((t) => t.status === "open").length,
    inProgress: tickets.filter((t) => t.status === "in_progress").length,
    closed: tickets.filter((t) => t.status === "closed").length,
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 px-4 py-12 relative">
        <div className="absolute top-10 right-10 w-40 h-40 bg-primary-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-56 h-56 bg-white/5 rounded-full blur-3xl"></div>

        <div className="max-w-[1440px] mx-auto relative z-10">
          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 shadow-lg">
              <p className="text-white/70 text-sm font-medium mb-2">Total Tickets</p>
              <p className="text-4xl font-bold text-white">{stats.total}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 shadow-lg">
              <p className="text-white/70 text-sm font-medium mb-2">Open Tickets</p>
              <p className="text-4xl font-bold text-green-300">{stats.open}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 shadow-lg">
              <p className="text-white/70 text-sm font-medium mb-2">Closed Tickets</p>
              <p className="text-4xl font-bold text-gray-300">{stats.closed}</p>
            </div>
          </div>

          {/* Tickets Section */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20 shadow-lg">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-white">Your Tickets</h2>
              <button
                onClick={() => {
                  setEditingTicket(null)
                  setShowForm(!showForm)
                }}
                className="px-6 py-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition-all duration-300"
              >
                {showForm ? "Cancel" : "New Ticket"}
              </button>
            </div>

            {showForm && (
              <div className="mb-8 p-6 bg-white/5 rounded-lg border border-white/10">
                <TicketForm
                  onSubmit={editingTicket ? handleUpdateTicket : handleAddTicket}
                  initialData={editingTicket}
                />
              </div>
            )}

            <TicketList
              tickets={tickets}
              onEdit={(ticket) => {
                setEditingTicket(ticket)
                setShowForm(true)
              }}
              onDelete={handleDeleteTicket}
            />
          </div>
        </div>
      </main>

      <ConfirmationModal
        isOpen={deleteConfirm.isOpen}
        title="Delete Ticket"
        message="Are you sure you want to delete this ticket? This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirm({ isOpen: false, ticketId: null })}
        confirmText="Delete"
        cancelText="Cancel"
        isDangerous={true}
      />

      {toast && <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />}
      <Footer />
    </div>
  )
}

"use client"

export default function TicketCard({ ticket, onEdit, onDelete }) {
  const priorityColors = {
    low: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    medium: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    high: "bg-red-500/20 text-red-300 border-red-500/30",
  }

  const statusColors = {
    open: "bg-green-500/20 text-green-300",
    in_progress: "bg-amber-500/20 text-amber-300",
    closed: "bg-gray-500/20 text-gray-300",
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-white font-semibold text-lg mb-2">{ticket.title}</h3>
          <p className="text-white/70 text-sm">{ticket.description}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(ticket)}
            className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded hover:bg-blue-500/30 transition-colors text-sm"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(ticket.id)}
            className="px-3 py-1 bg-red-500/20 text-red-300 rounded hover:bg-red-500/30 transition-colors text-sm"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="flex gap-3 flex-wrap">
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${priorityColors[ticket.priority]}`}>
          {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
        </span>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[ticket.status]}`}>
          {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
        </span>
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/70">{ticket.category}</span>
      </div>
    </div>
  )
}

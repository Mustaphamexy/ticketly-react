import TicketCard from "./TicketCard"

export default function TicketList({ tickets, onEdit, onDelete }) {
  if (tickets.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-white/70 text-lg">No tickets yet. Create one to get started!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {tickets.map((ticket) => (
        <TicketCard key={ticket.id} ticket={ticket} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  )
}

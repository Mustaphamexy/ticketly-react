import { Navigate } from "react-router-dom"

export default function ProtectedRoute({ children }) {
const currentUser = JSON.parse(localStorage.getItem("ticketapp_session"))
  if (!currentUser) {
    return <Navigate to="/login" replace />
  }

  return children
}

import { createContext, useContext, useState, useEffect } from 'react'

const GuestContext = createContext(null)

function generarGuestId() {
  const existing = localStorage.getItem('autofix_guest_id')
  if (existing) return existing
  const id = crypto.randomUUID()
  localStorage.setItem('autofix_guest_id', id)
  return id
}

export function GuestProvider({ children }) {
  const [guestId] = useState(generarGuestId)
  const [tickets, setTickets] = useState([])

  useEffect(() => {
    const raw = localStorage.getItem('autofix_tickets')
    const todos = raw ? JSON.parse(raw) : []
    setTickets(todos.filter((t) => t.guestId === guestId))
  }, [guestId])

  function crearTicket(ticket) {
    ticket.guestId = guestId
    ticket.creado = new Date().toISOString()
    const raw = localStorage.getItem('autofix_tickets')
    const todos = raw ? JSON.parse(raw) : []
    todos.push(ticket)
    localStorage.setItem('autofix_tickets', JSON.stringify(todos))
    setTickets(todos.filter((t) => t.guestId === guestId))
  }

  function actualizarTicket(id, datos) {
    const raw = localStorage.getItem('autofix_tickets')
    const todos = raw ? JSON.parse(raw) : []
    const idx = todos.findIndex((t) => t.id === id)
    if (idx !== -1) {
      todos[idx] = { ...todos[idx], ...datos }
      localStorage.setItem('autofix_tickets', JSON.stringify(todos))
      setTickets(todos.filter((t) => t.guestId === guestId))
    }
  }

  function eliminarTicket(id) {
    const raw = localStorage.getItem('autofix_tickets')
    const todos = raw ? JSON.parse(raw) : []
    const nuevos = todos.filter((t) => t.id !== id)
    localStorage.setItem('autofix_tickets', JSON.stringify(nuevos))
    setTickets(nuevos.filter((t) => t.guestId === guestId))
  }

  return (
    <GuestContext.Provider
      value={{ guestId, tickets, crearTicket, actualizarTicket, eliminarTicket }}
    >
      {children}
    </GuestContext.Provider>
  )
}

// eslint-disable-next-line react/only-export-components
export function useGuest() {
  const ctx = useContext(GuestContext)
  if (!ctx) throw new Error('useGuest debe usarse dentro de GuestProvider')
  return ctx
}

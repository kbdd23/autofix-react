import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useGuest } from '../context/GuestContext.jsx'

function formatDate(fecha) {
  const d = new Date(fecha + 'T12:00:00')
  return d.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' })
}

const BADGE_COLORS = {
  pendiente: 'bg-warning text-dark',
  confirmada: 'bg-success',
  completado: 'bg-primary',
  cancelado: 'bg-secondary',
}

export default function MisTickets() {
  const { tickets, eliminarTicket, actualizarTicket } = useGuest()
  const [demoMode, setDemoMode] = useState(false)

  const STATUS_MAP = {
    Pendiente: 'pendiente',
    Confirmada: 'confirmada',
    Completada: 'completado',
    Cancelada: 'cancelado',
  }

  const STATUS_LABELS = Object.keys(STATUS_MAP)

  function handleDelete(id) {
    if (window.confirm('¿Estás seguro de cancelar este ticket?')) {
      eliminarTicket(id)
    }
  }

  if (tickets.length === 0) {
    return (
      <section className="container py-5 text-center">
        <h2 className="fw-bold mb-4">Mis Tickets</h2>
        <div className="alert alert-info">
          No tienes tickets agendados.{' '}
          <Link to="/crear-ticket" className="alert-link">Crea uno aquí</Link>.
        </div>
      </section>
    )
  }

  return (
    <section className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Mis Tickets</h2>
        <div className="d-flex">
          <button
            className={`btn ${demoMode ? 'btn-success' : 'btn-secondary'} me-2`}
            onClick={() => setDemoMode((prev) => !prev)}
          >
            Demo
          </button>
          <Link to="/crear-ticket" className="btn btn-danger">+ Nuevo Ticket</Link>
        </div>
      </div>

      {tickets.map((t) => (
        <div key={t.id} className="card mb-3 ticket-card">
          <div className="card-header d-flex justify-content-between align-items-center">
            <span className="fw-bold">Ticket #{t.id.slice(0, 8)}</span>
            <div className="d-flex align-items-center gap-2">
              {demoMode && (
                <select
                  className="form-select form-select-sm"
                  style={{ width: 'auto' }}
                  value={Object.keys(STATUS_MAP).find(
                    (k) => STATUS_MAP[k] === t.estado
                  )}
                  onChange={(e) =>
                    actualizarTicket(t.id, { estado: STATUS_MAP[e.target.value] })
                  }
                >
                  {STATUS_LABELS.map((label) => (
                    <option key={label} value={label}>
                      {label}
                    </option>
                  ))}
                </select>
              )}
              <span className={`badge ${BADGE_COLORS[t.estado] || 'bg-secondary'}`}>
                {t.estado}
              </span>
            </div>
          </div>
          <div className="card-body">
            <div className="row">
              <div className="col-md-6">
                <p><strong>Cliente:</strong> {t.cliente}</p>
                <p><strong>Teléfono:</strong> {t.telefono}</p>
                <p><strong>Servicio:</strong> {t.servicio}</p>
              </div>
              <div className="col-md-6">
                <p><strong>Fecha:</strong> {formatDate(t.fecha)}</p>
                <p><strong>Hora:</strong> {t.hora}</p>
                {t.descripcion && (
                  <p><strong>Descripción:</strong> {t.descripcion}</p>
                )}
              </div>
            </div>
            <div className="d-flex gap-2 mt-3">
              <Link
                to={`/editar-ticket/${t.id}`}
                className="btn btn-sm btn-outline-primary"
              >
                Editar
              </Link>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => handleDelete(t.id)}
              >
                Cancelar Ticket
              </button>
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}

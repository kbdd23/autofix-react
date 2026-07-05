import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useGuest } from '../context/GuestContext.jsx'
import { getHorasOcupadas } from '../utils/availability.js'

const SERVICIOS = [
  'Revisión General',
  'Cambio de Aceite',
  'Diagnóstico Electrónico',
  'Frenos',
  'Alineación y Balanceo',
  'Transmisión',
  'Suspensión',
  'Sistema Eléctrico',
]

const HORAS = Array.from({ length: 12 }, (_, i) => {
  const h = i + 8
  return `${h.toString().padStart(2, '0')}:00`
})

export default function EditarTicket() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { actualizarTicket } = useGuest()

  const [form, setForm] = useState(null)
  const [errores, setErrores] = useState({})
  const [noEncontrado, setNoEncontrado] = useState(false)
  const [horasOcupadas, setHorasOcupadas] = useState(new Set())

  useEffect(() => {
    const raw = localStorage.getItem('autofix_tickets')
    if (!raw) return setNoEncontrado(true)
    const todos = JSON.parse(raw)
    const ticket = todos.find((t) => t.id === id)
    if (!ticket) return setNoEncontrado(true)
    setForm({
      cliente: ticket.cliente,
      telefono: ticket.telefono,
      servicio: ticket.servicio,
      descripcion: ticket.descripcion || '',
      fecha: ticket.fecha,
      hora: ticket.hora,
      estado: ticket.estado,
    })
  }, [id])

  useEffect(() => {
    if (!form) return
    setHorasOcupadas(getHorasOcupadas(form.fecha, id))
    if (form.hora && getHorasOcupadas(form.fecha, id).has(form.hora)) {
      setForm((prev) => prev ? { ...prev, hora: '' } : prev)
    }
  }, [form, id])

  function validar() {
    const err = {}
    if (!form.cliente.trim()) err.cliente = 'El nombre es obligatorio.'
    if (!form.telefono.trim()) err.telefono = 'El teléfono es obligatorio.'
    else if (!/^\+?\d{7,15}$/.test(form.telefono.trim()))
      err.telefono = 'Teléfono inválido.'
    if (!form.servicio) err.servicio = 'Selecciona un servicio.'
    if (!form.fecha) err.fecha = 'Selecciona una fecha.'
    if (!form.hora) err.hora = 'Selecciona una hora.'
    setErrores(err)
    return Object.keys(err).length === 0
  }

  function sanitizar(str) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' }
    return str.replace(/[&<>"']/g, (c) => map[c])
  }

  function handleChange(e) {
    const { id, value } = e.target
    setForm((prev) => ({ ...prev, [id]: value }))
    if (errores[id]) setErrores((prev) => ({ ...prev, [id]: '' }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validar()) return

    actualizarTicket(id, {
      cliente: sanitizar(form.cliente.trim()),
      telefono: sanitizar(form.telefono.trim()),
      servicio: form.servicio,
      descripcion: sanitizar(form.descripcion.trim()),
      fecha: form.fecha,
      hora: form.hora,
      estado: form.estado,
    })

    navigate('/mis-tickets')
  }

  if (noEncontrado) {
    return (
      <section className="container py-5 text-center">
        <h2>Ticket no encontrado</h2>
        <p className="lead">El ticket que buscas no existe o fue eliminado.</p>
      </section>
    )
  }

  if (!form) {
    return (
      <section className="container py-5 text-center">
        <div className="spinner-border text-danger" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </section>
    )
  }

  function hoy() {
    return new Date().toISOString().split('T')[0]
  }

  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">Editar Ticket</h2>
        <p className="lead">Modifica los datos de tu ticket de servicio.</p>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-8 agenda-form">
          <form className="bg-light p-4 rounded shadow-sm" onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label htmlFor="cliente" className="form-label">Nombre completo</label>
              <input
                type="text"
                className={`form-control ${errores.cliente ? 'is-invalid' : ''}`}
                id="cliente"
                value={form.cliente}
                onChange={handleChange}
                required
              />
              {errores.cliente && <div className="invalid-feedback">{errores.cliente}</div>}
            </div>

            <div className="mb-3">
              <label htmlFor="telefono" className="form-label">Teléfono</label>
              <input
                type="tel"
                className={`form-control ${errores.telefono ? 'is-invalid' : ''}`}
                id="telefono"
                value={form.telefono}
                onChange={handleChange}
                required
              />
              {errores.telefono && <div className="invalid-feedback">{errores.telefono}</div>}
            </div>

            <div className="mb-3">
              <label htmlFor="servicio" className="form-label">Tipo de servicio</label>
              <select
                className={`form-select ${errores.servicio ? 'is-invalid' : ''}`}
                id="servicio"
                value={form.servicio}
                onChange={handleChange}
                required
              >
                <option value="">Selecciona una opción</option>
                {SERVICIOS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {errores.servicio && <div className="invalid-feedback">{errores.servicio}</div>}
            </div>

            <div className="mb-3">
              <label htmlFor="descripcion" className="form-label">Descripción</label>
              <textarea
                className="form-control"
                id="descripcion"
                rows="3"
                value={form.descripcion}
                onChange={handleChange}
              ></textarea>
            </div>

            <div className="mb-3">
              <label htmlFor="fecha" className="form-label">Fecha</label>
              <input
                type="date"
                className={`form-control ${errores.fecha ? 'is-invalid' : ''}`}
                id="fecha"
                value={form.fecha}
                onChange={handleChange}
                min={hoy()}
                required
              />
              {errores.fecha && <div className="invalid-feedback">{errores.fecha}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">Selecciona una hora</label>
              <div className="hora-grid">
                {HORAS.map((h) => {
                  const ocupada = horasOcupadas.has(h)
                  return (
                    <button
                      key={h}
                      type="button"
                      disabled={ocupada}
                      className={`hora-btn ${form.hora === h ? 'hora-selected' : ''} ${ocupada ? 'hora-ocupada' : ''}`}
                      onClick={() => !ocupada && setForm((prev) => prev ? { ...prev, hora: h } : prev)}
                    >
                      {h}
                    </button>
                  )
                })}
              </div>
              {errores.hora && <div className="text-danger small mt-1">{errores.hora}</div>}
            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-danger flex-grow-1">
                Guardar Cambios
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => navigate('/mis-tickets')}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

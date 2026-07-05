import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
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

export default function CrearTicket() {
  const navigate = useNavigate()
  const { crearTicket } = useGuest()

  const [form, setForm] = useState({
    cliente: '',
    telefono: '',
    servicio: '',
    descripcion: '',
    fecha: '',
    hora: '',
  })

  const [paso, setPaso] = useState(1)
  const [errores, setErrores] = useState({})
  const [horasOcupadas, setHorasOcupadas] = useState(new Set())

  const telefonoValido = /^\+?\d{7,15}$/.test(form.telefono.trim())

  useEffect(() => {
    setHorasOcupadas(getHorasOcupadas(form.fecha))
    if (form.hora && getHorasOcupadas(form.fecha).has(form.hora)) {
      setForm((prev) => ({ ...prev, hora: '' }))
    }
  }, [form.fecha, form.hora])

  function isCompleto() {
    return (
      form.cliente.trim() !== '' &&
      telefonoValido &&
      form.servicio !== '' &&
      form.fecha !== '' &&
      form.hora !== ''
    )
  }

  useEffect(() => {
    if (form.cliente.trim() !== '' && telefonoValido) setPaso((p) => Math.max(p, 2))
    else setPaso(1)
  }, [form.cliente, form.telefono, telefonoValido])

  useEffect(() => {
    if (form.servicio !== '') setPaso((p) => Math.max(p, 3))
  }, [form.servicio])

  useEffect(() => {
    if (form.fecha !== '') setPaso((p) => Math.max(p, 5))
    else if (paso >= 4) setPaso(4)
  }, [form.fecha, paso])

  function handleChange(e) {
    const { id, value } = e.target
    setForm((prev) => ({ ...prev, [id]: value }))
    if (errores[id]) setErrores((prev) => ({ ...prev, [id]: '' }))
  }

  function sanitizar(str) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' }
    return str.replace(/[&<>"']/g, (c) => map[c])
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!isCompleto()) return

    const ticket = {
      id: crypto.randomUUID(),
      cliente: sanitizar(form.cliente.trim()),
      telefono: sanitizar(form.telefono.trim()),
      servicio: form.servicio,
      descripcion: sanitizar(form.descripcion.trim()),
      fecha: form.fecha,
      hora: form.hora,
      estado: 'pendiente',
    }

    crearTicket(ticket)
    navigate('/mis-tickets')
  }

  function hoy() {
    return new Date().toISOString().split('T')[0]
  }

  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">Crear Ticket de Servicio</h2>
        <p className="lead">Completa los datos paso a paso para agendar tu atención.</p>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-8 agenda-form">
          <form className="bg-light p-4 rounded shadow-sm" onSubmit={handleSubmit} noValidate>
            {/* PASO 1: Nombre + Teléfono */}
            <div className={`form-step ${paso >= 1 ? 'step-visible' : 'step-hidden'}`}>
              <div className="mb-3">
                <label htmlFor="cliente" className="form-label">Nombre completo</label>
                <input
                  type="text"
                  className={`form-control ${errores.cliente ? 'is-invalid' : ''}`}
                  id="cliente"
                  value={form.cliente}
                  onChange={handleChange}
                  placeholder="Tu nombre"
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
                  placeholder="+56912345678"
                  required
                />
                {errores.telefono && <div className="invalid-feedback">{errores.telefono}</div>}
              </div>
            </div>

            {/* PASO 2: Servicio */}
            <div className={`form-step ${paso >= 2 ? 'step-visible' : 'step-hidden'}`}>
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
            </div>

            {/* PASO 3: Descripción + Fecha */}
            <div className={`form-step ${paso >= 3 ? 'step-visible' : 'step-hidden'}`}>
              <div className="mb-3">
                <label htmlFor="descripcion" className="form-label">
                  Descripción del problema <small className="text-muted">(opcional)</small>
                </label>
                <textarea
                  className="form-control"
                  id="descripcion"
                  rows="3"
                  value={form.descripcion}
                  onChange={handleChange}
                  placeholder="Describe el problema o servicios adicionales..."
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
            </div>

            {/* PASO 4: Horas */}
            <div className={`form-step ${paso >= 4 ? 'step-visible' : 'step-hidden'}`}>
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
                        onClick={() => !ocupada && setForm((prev) => ({ ...prev, hora: h }))}
                      >
                        {h}
                      </button>
                    )
                  })}
                </div>
                {errores.hora && <div className="text-danger small mt-1">{errores.hora}</div>}
              </div>
            </div>

            {/* Botón submit */}
            <button
              type="submit"
              className={`btn w-100 mt-4 btn-submit ${isCompleto() ? 'btn-ready' : 'btn-disabled'}`}
              disabled={!isCompleto()}
            >
              Crear Ticket
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

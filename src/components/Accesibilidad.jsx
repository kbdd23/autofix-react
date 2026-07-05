import { useState } from 'react'

export default function Accesibilidad({ activeMode, setActiveMode }) {
  const [open, setOpen] = useState(false)

  const modes = [
    { id: 'texto-grande', label: 'Texto grande' },
    { id: 'alto-contraste', label: 'Alto contraste' },
    { id: 'contraste-texto', label: 'Contraste + texto' },
    { id: 'normal', label: 'Restablecer' },
  ]

  function handleClick(mode) {
    if (mode === 'normal') {
      setActiveMode('')
    } else if (activeMode === mode) {
      setActiveMode('')
    } else {
      setActiveMode(mode)
    }
  }

  return (
    <div className="a11y-widget">
      <button
        className="a11y-toggle"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        Accesibilidad
      </button>
      {open && (
        <div className="a11y-panel">
          <p>Cambia el tamaño del texto, el contraste y el contraste del texto para una mejor experiencia.</p>
          <div className="a11y-grid">
            {modes.map((m) => (
              <button
                key={m.id}
                className={`a11y-option ${activeMode === m.id ? 'border-light' : ''}`}
                onClick={() => handleClick(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

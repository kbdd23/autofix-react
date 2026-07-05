import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-autofix shadow-sm">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/" aria-label="Ir a Inicio">
          <img
            src="/imagenes/ChatGPT_Image_26_may_2025__11_16_35_a.m.__1_-removebg-preview.png"
            alt="Logo AutoFix"
            width="40"
            height="40"
            className="me-2 rounded-circle"
          />
          <strong className="fs-4">AutoFix</strong>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuNav"
          aria-controls="menuNav"
          aria-expanded="false"
          aria-label="Abrir menú"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="menuNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-2">
            <li className="nav-item">
              <Link className="nav-link" to="/">Inicio</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/crear-ticket">Agendar</Link>
            </li>
            <li className="nav-item">
              <Link className="btn btn-outline-light ms-lg-3" to="/mis-tickets">
                Mis Tickets
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

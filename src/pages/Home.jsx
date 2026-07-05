import { Link } from 'react-router-dom'

const marcas = [
  'Audi.png', 'Bmw.png', 'Chevrolet.png', 'Ford.png', 'Honda.png',
  'Hyundai.png', 'Jaguar.png', 'Jeep.png', 'Land-Rover.png', 'Lexus.png',
  'Mazda.png', 'Mercedes.png', 'Mitsubishi.png', 'Nissan.png', 'Porsche.png',
  'Subaru.png', 'Toyota.png',
]

export default function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container">
          <h1>Bienvenido a AutoFix</h1>
          <p className="lead">
            Tu taller mecánico de confianza. Agenda tu servicio como invitado,
            sin necesidad de registro.
          </p>
          <Link to="/crear-ticket" className="btn btn-danger mt-3">
            Agendar Ahora
          </Link>
        </div>
      </section>

      <section className="container-fluid p-0 my-5">
        <div id="carouselPrincipal" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#carouselPrincipal" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselPrincipal" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselPrincipal" data-bs-slide-to="2" aria-label="Slide 3"></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src="/imagenes/2150170020.jpg" className="d-block w-100" alt="Revisión técnica" />
              <div className="carousel-caption d-block">
                <h4>Revisiones Técnicas</h4>
                <h5>Las mejores revisiones técnicas entre muchos talleres</h5>
              </div>
            </div>
            <div className="carousel-item">
              <img src="/imagenes/timos_talleres.jpg" className="d-block w-100" alt="Cambio de aceite" />
              <div className="carousel-caption d-block">
                <h4>Cambios de Aceite</h4>
                <h5>Mucho más rápido que otros talleres y con aceite de calidad</h5>
              </div>
            </div>
            <div className="carousel-item">
              <img src="/imagenes/como-reparar-un-motor.jpg" className="d-block w-100" alt="Reparación de motor" />
              <div className="carousel-caption d-block">
                <h4>Reparación de Motor</h4>
                <h5>Rápida y barata, la mejor de todas</h5>
              </div>
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselPrincipal" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Anterior</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselPrincipal" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Siguiente</span>
          </button>
        </div>
      </section>

      <section className="marcas py-5">
        <div className="container">
          <h2 className="text-center mb-4">Trabajamos con las mejores marcas</h2>
          <div className="marcas-scroll">
            <div className="marcas-track">
              {marcas.concat(marcas).map((m, i) => (
                <img key={i} src={`/marcas/${m}`} alt={`Marca ${m.replace('.png', '')}`} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

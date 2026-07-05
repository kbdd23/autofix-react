import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { GuestProvider } from './context/GuestContext.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Accesibilidad from './components/Accesibilidad.jsx'
import Home from './pages/Home.jsx'
import CrearTicket from './pages/CrearTicket.jsx'
import MisTickets from './pages/MisTickets.jsx'
import EditarTicket from './pages/EditarTicket.jsx'
import './App.css'

function App() {
  const [activeMode, setActiveMode] = useState('')

  const a11yClass = activeMode === 'texto-grande' ? 'texto-grande'
    : activeMode === 'alto-contraste' ? 'alto-contraste'
    : activeMode === 'contraste-texto' ? 'contraste-texto'
    : ''

  return (
    <GuestProvider>
      <div className={`page-shell ${a11yClass}`}>
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/crear-ticket" element={<CrearTicket />} />
            <Route path="/mis-tickets" element={<MisTickets />} />
            <Route path="/editar-ticket/:id" element={<EditarTicket />} />
          </Routes>
        </main>

        <Footer />

        <Accesibilidad
          activeMode={activeMode}
          setActiveMode={setActiveMode}
        />
      </div>
    </GuestProvider>
  )
}

export default App

import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Reservas from './pages/Reservas'
import Admin from './pages/Admin'
import Dashboard from './pages/admin/Dashboard'
import Calendario from './pages/admin/Calendario'
import ReservasAdmin from './pages/admin/Reservas'
import NuevaReserva from './pages/admin/NuevaReserva'

function AnimatedRoutes() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')
  // Use top-level segment as key so admin sub-routes don't remount
  const animKey = location.pathname.split('/')[1] || 'home'

  return (
    <>
      {!isAdmin && <Header />}
      <AnimatePresence mode="wait">
        <motion.div
          key={animKey}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/reservas" element={<Reservas />} />
            <Route path="/admin" element={<Admin />}>
              <Route index element={<Dashboard />} />
              <Route path="calendario" element={<Calendario />} />
              <Route path="reservas" element={<ReservasAdmin />} />
              <Route path="nueva" element={<NuevaReserva />} />
            </Route>
          </Routes>
        </motion.div>
      </AnimatePresence>
      {!isAdmin && <Footer />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  )
}

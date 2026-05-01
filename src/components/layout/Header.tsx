import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Servicios', href: '/#servicios' },
  { label: 'Sobre Marcos', href: '/#marcos' },
  { label: 'Galería', href: '/#galeria' },
  { label: 'Reseñas', href: '/#resenas' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#') && isHome) {
      e.preventDefault()
      const id = href.slice(2)
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-sm border-b border-[#E8E0D6]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-none">
            <span className={`font-serif text-xl font-semibold tracking-tight transition-colors duration-500 ${scrolled ? 'text-[#1A1A1A]' : 'text-white'}`}>
              D'Marcos
            </span>
            <span className={`text-[10px] uppercase tracking-[0.15em] font-medium transition-colors duration-500 ${scrolled ? 'text-[#8B6F47]' : 'text-[#C4A882]'}`}>
              Peluquería Canina
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <a
                key={link.label}
                href={link.href}
                onClick={e => handleNavClick(e, link.href)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  scrolled
                    ? 'text-[#3A3A3A] hover:text-[#8B6F47]'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/reservas"
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                scrolled
                  ? 'bg-[#1A1A1A] text-[#FAF8F5] hover:bg-[#8B6F47]'
                  : 'bg-white text-[#1A1A1A] hover:bg-[#C4A882] hover:text-white border border-white/30'
              }`}
            >
              Reservar cita
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`md:hidden p-2 transition-colors duration-500 ${scrolled ? 'text-[#1A1A1A]' : 'text-white'}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Menú"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-[#FAF8F5] flex flex-col pt-20 px-8"
          >
            <nav className="flex flex-col gap-6 mt-4">
              {NAV_LINKS.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={e => { handleNavClick(e, link.href); setMenuOpen(false) }}
                  className="text-2xl font-serif text-[#1A1A1A] hover:text-[#8B6F47] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <Link
                to="/reservas"
                onClick={() => setMenuOpen(false)}
                className="mt-4 inline-block text-center px-8 py-4 bg-[#1A1A1A] text-[#FAF8F5] rounded-full text-lg font-medium"
              >
                Reservar cita
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

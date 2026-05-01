import { Link } from 'react-router-dom'
import { MapPin, Phone } from 'lucide-react'

function InstagramIcon({ size = 15, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-[#FAF8F5] py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="font-serif text-2xl font-semibold mb-1">D'Marcos</div>
          <div className="text-xs text-[#8B6F47] uppercase tracking-[0.15em] mb-4">Peluquería Canina · Madrid</div>
          <p className="text-sm text-[#9A9A9A] leading-relaxed max-w-xs">
            Cuidado profesional y cercano para tu perro. Porque cada mascota merece lo mejor.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-[#8B6F47] mb-4 font-medium">Contacto</h4>
          <ul className="space-y-3 text-sm text-[#C8C8C8]">
            <li className="flex items-start gap-3">
              <MapPin size={15} className="text-[#8B6F47] mt-0.5 shrink-0" />
              <span>Madrid, zona premium<br />Consulta dirección por WhatsApp</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={15} className="text-[#8B6F47] shrink-0" />
              <a href="tel:+34600000000" className="hover:text-white transition-colors">+34 600 000 000</a>
            </li>
            <li className="flex items-center gap-3">
              <InstagramIcon size={15} className="text-[#8B6F47] shrink-0" />
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">@dmarcos.canina</a>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-[#8B6F47] mb-4 font-medium">Horario</h4>
          <ul className="space-y-2 text-sm text-[#C8C8C8]">
            <li className="flex justify-between"><span>Lunes — Viernes</span><span>10:00 – 19:00</span></li>
            <li className="flex justify-between text-[#6A6A6A]"><span>Sábado</span><span>Cerrado</span></li>
            <li className="flex justify-between text-[#6A6A6A]"><span>Domingo</span><span>Cerrado</span></li>
          </ul>
          <Link
            to="/reservas"
            className="mt-6 inline-block px-5 py-2.5 text-sm border border-[#8B6F47] text-[#8B6F47] rounded-full hover:bg-[#8B6F47] hover:text-white transition-all duration-300"
          >
            Reservar cita
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-[#2A2A2A] flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-[#5A5A5A]">
        <span>© {new Date().getFullYear()} D'Marcos Peluquería Canina. Todos los derechos reservados.</span>
        <Link to="/admin" className="hover:text-[#8B6F47] transition-colors">Acceso administrador</Link>
      </div>
    </footer>
  )
}

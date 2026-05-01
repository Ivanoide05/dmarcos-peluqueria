import { NavLink, Link } from 'react-router-dom'
import { LayoutDashboard, CalendarDays, ClipboardList, PlusCircle, Globe, X } from 'lucide-react'

const NAV = [
  { to: '/admin',          label: 'Dashboard',      icon: LayoutDashboard, end: true },
  { to: '/admin/calendario', label: 'Calendario',   icon: CalendarDays,    end: false },
  { to: '/admin/reservas', label: 'Reservas',        icon: ClipboardList,   end: false },
  { to: '/admin/nueva',    label: 'Nueva reserva',   icon: PlusCircle,      end: false },
]

interface Props {
  open: boolean
  onClose: () => void
}

export default function Sidebar({ open, onClose }: Props) {
  return (
    <>
      {/* Overlay móvil */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed top-0 left-0 h-full w-[260px] bg-[#111111] flex flex-col z-30
        transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:flex
      `}>
        {/* Logo */}
        <div className="px-6 pt-8 pb-6 border-b border-white/8">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-serif text-white text-lg font-medium leading-tight">D'Marcos</p>
              <p className="text-[#8B6F47] text-[10px] uppercase tracking-widest font-medium">Panel Admin</p>
            </div>
            <button onClick={onClose} className="lg:hidden text-white/40 hover:text-white transition p-1">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-[#8B6F47]/20 text-[#C4A882]'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-6 py-5 border-t border-white/8">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition mb-3"
          >
            <Globe size={14} />
            Volver a la web
          </Link>
          <p className="text-[10px] text-white/20 uppercase tracking-wide">Sesión activa</p>
          <p className="text-[11px] text-white/30 truncate">admin@dmarcos.es</p>
        </div>
      </aside>
    </>
  )
}

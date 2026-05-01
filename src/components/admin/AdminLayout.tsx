import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Menu, LogOut } from 'lucide-react'
import Sidebar from './Sidebar'

const TITLES: Record<string, string> = {
  '/admin':            'Dashboard',
  '/admin/calendario': 'Calendario',
  '/admin/reservas':   'Reservas',
  '/admin/nueva':      'Nueva reserva',
}

interface Props {
  onLogout: () => void
}

export default function AdminLayout({ onLogout }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const title = TITLES[location.pathname] ?? 'Admin'

  const handleLogout = () => {
    onLogout()
    navigate('/admin')
  }

  return (
    <div className="flex h-screen bg-[#FAF8F5] overflow-hidden">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-14 bg-white border-b border-[#F0EBE3] flex items-center px-4 gap-4 shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 text-[#6B5B4E] hover:text-[#1A1A1A] transition"
          >
            <Menu size={20} />
          </button>

          <h1 className="font-medium text-[#1A1A1A] text-sm flex-1">{title}</h1>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-xs text-[#9A9A9A] hover:text-[#1A1A1A] transition"
          >
            <LogOut size={14} />
            Salir
          </button>

          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-[#8B6F47] flex items-center justify-center text-white text-xs font-bold">
            M
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

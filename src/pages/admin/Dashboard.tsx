import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { CalendarDays, ClipboardList, PlusCircle, Globe, ArrowRight } from 'lucide-react'
import { getBookings } from '../../lib/storage'
import { SERVICES } from '../../lib/services'
import KPICard from '../../components/admin/KPICard'
import StatusBadge from '../../components/admin/StatusBadge'

export default function Dashboard() {
  const bookings = getBookings()
  const today = format(new Date(), 'yyyy-MM-dd')

  const kpis = useMemo(() => {
    const todayCount = bookings.filter(b => b.date === today && b.status !== 'cancelled').length
    const pending = bookings.filter(b => b.status === 'pending').length
    const completed = bookings.filter(b => b.status === 'completed').length
    const revenue = bookings
      .filter(b => b.status === 'confirmed' || b.status === 'completed')
      .reduce((sum, b) => sum + b.service.price, 0)
    const uniqueClients = new Set(bookings.map(b => b.clientName)).size
    return { todayCount, pending, completed, revenue, uniqueClients, total: bookings.length }
  }, [bookings, today])

  const upcoming = useMemo(() =>
    bookings
      .filter(b => b.date >= today && b.status !== 'cancelled')
      .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))
      .slice(0, 5),
    [bookings, today]
  )

  const serviceStats = useMemo(() => {
    const counts: Record<string, number> = {}
    bookings.forEach(b => { counts[b.service.id] = (counts[b.service.id] || 0) + 1 })
    const max = Math.max(...Object.values(counts), 1)
    return SERVICES.map(s => ({ ...s, count: counts[s.id] || 0, pct: ((counts[s.id] || 0) / max) * 100 }))
      .sort((a, b) => b.count - a.count)
  }, [bookings])

  const shortcuts = [
    { label: 'Ver calendario', icon: CalendarDays, to: '/admin/calendario', desc: 'Vista mensual' },
    { label: 'Todas las reservas', icon: ClipboardList, to: '/admin/reservas', desc: 'Gestiona citas' },
    { label: 'Nueva reserva', icon: PlusCircle, to: '/admin/nueva', desc: 'Crear manual' },
    { label: 'Ir a la web', icon: Globe, to: '/', desc: 'Vista pública' },
  ]

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h2 className="font-serif text-2xl font-medium text-[#1A1A1A]">Dashboard</h2>
        <p className="text-sm text-[#6B5B4E] mt-1">Resumen del negocio</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <KPICard label="Citas hoy"    value={kpis.todayCount} />
        <KPICard label="Pendientes"   value={kpis.pending}    accent />
        <KPICard label="Completadas"  value={kpis.completed}  />
        <KPICard label="Ingresos est." value={`${kpis.revenue}€`} accent />
        <KPICard label="Clientes"     value={kpis.uniqueClients} />
        <KPICard label="Total reservas" value={kpis.total}   />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Próximas citas */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#F0EBE3] p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-[#1A1A1A] text-sm">Próximas citas</h3>
            <Link to="/admin/calendario" className="text-xs text-[#8B6F47] flex items-center gap-1 hover:underline">
              Ver calendario <ArrowRight size={11} />
            </Link>
          </div>

          {upcoming.length === 0 ? (
            <div className="py-10 text-center text-[#9A9A9A]">
              <CalendarDays size={28} className="mx-auto mb-2 opacity-40" />
              <p className="text-sm">No hay citas próximas</p>
            </div>
          ) : (
            <div className="space-y-3">
              {upcoming.map(b => (
                <div key={b.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#8B6F47]/15 flex items-center justify-center text-[#8B6F47] text-xs font-bold shrink-0">
                    {b.clientName.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#1A1A1A] truncate">{b.clientName} <span className="text-[#8B6F47]">— {b.dogName}</span></p>
                    <p className="text-xs text-[#9A9A9A] truncate">
                      {b.service.name} · {format(new Date(b.date + 'T12:00'), "EEE d MMM", { locale: es })} {b.time}h
                    </p>
                  </div>
                  <StatusBadge status={b.status} size="sm" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Servicios populares */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#F0EBE3] p-5">
          <h3 className="font-medium text-[#1A1A1A] text-sm mb-4">Servicios más solicitados</h3>
          <div className="space-y-3">
            {serviceStats.map(s => (
              <div key={s.id}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#1A1A1A] font-medium">{s.name}</span>
                  <span className="text-[#9A9A9A]">{s.count} reservas</span>
                </div>
                <div className="h-1.5 bg-[#F0EBE3] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#8B6F47] rounded-full transition-all duration-500"
                    style={{ width: `${s.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Shortcuts */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {shortcuts.map(({ label, icon: Icon, to, desc }) => (
          <Link
            key={to}
            to={to}
            className="bg-white rounded-2xl shadow-sm border border-[#F0EBE3] p-4 flex flex-col gap-2 hover:border-[#8B6F47]/40 hover:shadow-md transition-all duration-200 group"
          >
            <div className="w-9 h-9 rounded-xl bg-[#8B6F47]/10 flex items-center justify-center">
              <Icon size={17} className="text-[#8B6F47]" />
            </div>
            <p className="text-sm font-medium text-[#1A1A1A] group-hover:text-[#8B6F47] transition-colors">{label}</p>
            <p className="text-xs text-[#9A9A9A]">{desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

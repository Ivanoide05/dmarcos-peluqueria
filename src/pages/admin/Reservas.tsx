import { useState, useMemo } from 'react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Search, Trash2 } from 'lucide-react'
import { getBookings, updateBookingStatus, deleteBooking } from '../../lib/storage'
import type { BookingStatus } from '../../lib/types'
import StatusBadge from '../../components/admin/StatusBadge'

const STATUSES: { value: BookingStatus | 'all'; label: string }[] = [
  { value: 'all',       label: 'Todos los estados' },
  { value: 'pending',   label: 'Pendiente' },
  { value: 'confirmed', label: 'Confirmada' },
  { value: 'completed', label: 'Completada' },
  { value: 'cancelled', label: 'Cancelada' },
]

export default function Reservas() {
  const [bookings, setBookings] = useState(getBookings)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<BookingStatus | 'all'>('all')
  const [dateFilter, setDateFilter] = useState('')

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return bookings
      .filter(b => {
        if (statusFilter !== 'all' && b.status !== statusFilter) return false
        if (dateFilter && b.date !== dateFilter) return false
        if (q && !b.clientName.toLowerCase().includes(q) && !b.dogName.toLowerCase().includes(q)) return false
        return true
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }, [bookings, search, statusFilter, dateFilter])

  const handleStatus = (id: string, status: BookingStatus) => {
    updateBookingStatus(id, status)
    setBookings(getBookings())
  }

  const handleDelete = (id: string) => {
    if (!confirm('¿Eliminar esta reserva?')) return
    deleteBooking(id)
    setBookings(getBookings())
  }

  return (
    <div className="space-y-5 max-w-6xl">
      <div>
        <h2 className="font-serif text-2xl font-medium text-[#1A1A1A]">Todas las reservas</h2>
        <p className="text-sm text-[#6B5B4E] mt-1">Gestiona, filtra y actualiza el estado de las reservas.</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-[#F0EBE3] px-4 py-3 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[180px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A9A9A]" />
          <input
            type="text"
            placeholder="Buscar cliente o perro..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-sm rounded-xl border border-[#E8E0D6] bg-[#FAF8F5] focus:outline-none focus:border-[#8B6F47] focus:ring-1 focus:ring-[#8B6F47]/20"
          />
        </div>

        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value as BookingStatus | 'all')}
          className="text-sm px-3 py-2 rounded-xl border border-[#E8E0D6] bg-[#FAF8F5] focus:outline-none focus:border-[#8B6F47] text-[#1A1A1A]"
        >
          {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>

        <input
          type="date"
          value={dateFilter}
          onChange={e => setDateFilter(e.target.value)}
          className="text-sm px-3 py-2 rounded-xl border border-[#E8E0D6] bg-[#FAF8F5] focus:outline-none focus:border-[#8B6F47] text-[#1A1A1A]"
        />

        <span className="text-xs text-[#9A9A9A] ml-auto">{filtered.length} reserva{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-[#F0EBE3] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#F0EBE3] bg-[#FAF8F5]">
                {['Cliente / Perro', 'Servicio', 'Fecha', 'Teléfono', 'Estado', 'Acciones'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-[10px] uppercase tracking-wide font-semibold text-[#9A9A9A]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-[#9A9A9A] text-sm">
                    No hay reservas para esta selección.
                  </td>
                </tr>
              ) : filtered.map(b => (
                <tr key={b.id} className="border-b border-[#F0EBE3] last:border-0 hover:bg-[#FAF8F5] transition-colors duration-100">
                  <td className="px-4 py-3">
                    <p className="font-medium text-[#1A1A1A]">{b.clientName}</p>
                    <p className="text-xs text-[#8B6F47]">{b.dogName}{b.dogBreed ? ` · ${b.dogBreed}` : ''}</p>
                  </td>
                  <td className="px-4 py-3 text-[#6B5B4E]">{b.service.name}</td>
                  <td className="px-4 py-3">
                    <p className="text-[#1A1A1A] capitalize">
                      {format(new Date(b.date + 'T12:00'), "EEE d MMM", { locale: es })}
                    </p>
                    <p className="text-xs text-[#9A9A9A]">{b.time}h</p>
                  </td>
                  <td className="px-4 py-3 text-[#6B5B4E] text-xs">{b.clientPhone}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={b.status} size="sm" />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <select
                        value={b.status}
                        onChange={e => handleStatus(b.id, e.target.value as BookingStatus)}
                        className="text-xs px-2 py-1.5 rounded-lg border border-[#E8E0D6] bg-[#FAF8F5] focus:outline-none focus:border-[#8B6F47] text-[#1A1A1A]"
                      >
                        <option value="pending">Pendiente</option>
                        <option value="confirmed">Confirmada</option>
                        <option value="completed">Completada</option>
                        <option value="cancelled">Cancelada</option>
                      </select>
                      <button
                        onClick={() => handleDelete(b.id)}
                        className="p-1.5 text-[#9A9A9A] hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { LogOut, RefreshCw, CheckCircle, XCircle, Trash2, Lock, Plus } from 'lucide-react'
import { getAllBookings, updateBookingStatus, deleteBooking, blockSlot } from '../../lib/api'
import type { Booking, BookingStatus } from '../../lib/types'

interface Props {
  onLogout: () => void
}

const STATUS_COLORS: Record<BookingStatus, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-green-100 text-green-700',
  completed: 'bg-blue-100 text-blue-700',
  cancelled: 'bg-red-100 text-red-600',
}

const STATUS_LABELS: Record<BookingStatus, string> = {
  pending: 'Pendiente',
  confirmed: 'Confirmada',
  completed: 'Completada',
  cancelled: 'Cancelada',
}

export default function AdminDashboard({ onLogout }: Props) {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | BookingStatus>('pending')
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [blockDate, setBlockDate] = useState('')
  const [blockTime, setBlockTime] = useState('')
  const [blockReason, setBlockReason] = useState('')

  const load = async () => {
    setLoading(true)
    const data = await getAllBookings()
    setBookings(data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()))
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const handleStatus = async (id: string, status: BookingStatus) => {
    await updateBookingStatus(id, status)
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b))
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Eliminar esta reserva?')) return
    await deleteBooking(id)
    setBookings(prev => prev.filter(b => b.id !== id))
  }

  const handleBlock = async () => {
    if (!blockDate || !blockTime) return
    await blockSlot({ date: blockDate, time: blockTime, reason: blockReason })
    setBlockDate('')
    setBlockTime('')
    setBlockReason('')
    alert(`Horario ${blockDate} ${blockTime} bloqueado`)
  }

  const filtered = bookings.filter(b => {
    if (filter !== 'all' && b.status !== filter) return false
    if (selectedDate && b.date !== selectedDate) return false
    return true
  })

  const todayCount = bookings.filter(b => b.date === format(new Date(), 'yyyy-MM-dd') && b.status !== 'cancelled').length
  const pendingCount = bookings.filter(b => b.status === 'pending').length

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white">
      {/* Top bar */}
      <div className="border-b border-[#1E1E1E] px-6 py-4 flex items-center justify-between">
        <div>
          <div className="font-serif text-lg font-medium">D'Marcos Admin</div>
          <div className="text-xs text-[#8B6F47]">Panel de reservas</div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={load} className="p-2 text-[#9A9A9A] hover:text-white transition">
            <RefreshCw size={16} />
          </button>
          <button onClick={onLogout} className="flex items-center gap-2 text-sm text-[#9A9A9A] hover:text-white transition">
            <LogOut size={15} /> Salir
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Hoy', value: todayCount, color: 'text-white' },
            { label: 'Pendientes', value: pendingCount, color: 'text-yellow-400' },
            { label: 'Total', value: bookings.length, color: 'text-[#8B6F47]' },
          ].map(stat => (
            <div key={stat.label} className="bg-[#1A1A1A] rounded-2xl p-5">
              <div className={`text-3xl font-serif font-bold mb-1 ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-[#6A6A6A] uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Bookings list */}
          <div className="lg:col-span-2">
            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-4 items-center">
              <input
                type="date"
                value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
                className="bg-[#1A1A1A] border border-[#2A2A2A] text-white text-sm px-3 py-2 rounded-xl focus:outline-none focus:border-[#8B6F47]"
              />
              {(['all', 'pending', 'confirmed', 'completed', 'cancelled'] as const).map(s => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`px-3 py-2 text-xs rounded-xl font-medium transition ${
                    filter === s ? 'bg-[#8B6F47] text-white' : 'bg-[#1A1A1A] text-[#9A9A9A] hover:text-white'
                  }`}
                >
                  {s === 'all' ? 'Todas' : STATUS_LABELS[s]}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="flex justify-center py-16">
                <div className="w-8 h-8 border-2 border-[#8B6F47] border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-16 text-[#6A6A6A]">No hay reservas para esta selección.</div>
            ) : (
              <div className="space-y-3">
                {filtered.map((booking, i) => (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="bg-[#1A1A1A] rounded-2xl p-5"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="font-medium">{booking.clientName}</div>
                        <div className="text-sm text-[#8B6F47]">{booking.dogName} {booking.dogBreed ? `· ${booking.dogBreed}` : ''}</div>
                      </div>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_COLORS[booking.status]}`}>
                        {STATUS_LABELS[booking.status]}
                      </span>
                    </div>
                    <div className="text-sm text-[#9A9A9A] mb-3 space-y-1">
                      <div>
                        {format(new Date(booking.date + 'T12:00:00'), "EEE d MMM", { locale: es })} · {booking.time}h · {booking.service.name}
                      </div>
                      <div>{booking.clientPhone}</div>
                      {booking.notes && <div className="text-[#6A6A6A] italic text-xs">{booking.notes}</div>}
                    </div>
                    <div className="flex gap-2">
                      {booking.status === 'pending' && (
                        <button
                          onClick={() => handleStatus(booking.id, 'confirmed')}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-green-500/10 text-green-400 text-xs rounded-lg hover:bg-green-500/20 transition"
                        >
                          <CheckCircle size={12} /> Confirmar
                        </button>
                      )}
                      {booking.status !== 'cancelled' && booking.status !== 'completed' && (
                        <button
                          onClick={() => handleStatus(booking.id, 'cancelled')}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 text-red-400 text-xs rounded-lg hover:bg-red-500/20 transition"
                        >
                          <XCircle size={12} /> Cancelar
                        </button>
                      )}
                      {booking.status === 'confirmed' && (
                        <button
                          onClick={() => handleStatus(booking.id, 'completed')}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500/10 text-blue-400 text-xs rounded-lg hover:bg-blue-500/20 transition"
                        >
                          <CheckCircle size={12} /> Completada
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(booking.id)}
                        className="ml-auto flex items-center gap-1.5 px-3 py-1.5 bg-[#2A2A2A] text-[#6A6A6A] text-xs rounded-lg hover:bg-red-500/10 hover:text-red-400 transition"
                      >
                        <Trash2 size={12} /> Eliminar
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Block slot panel */}
          <div className="bg-[#1A1A1A] rounded-2xl p-6 h-fit">
            <div className="flex items-center gap-2 mb-5">
              <Lock size={15} className="text-[#8B6F47]" />
              <h3 className="font-medium text-sm">Bloquear horario</h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-[#6A6A6A] mb-1.5 uppercase tracking-wide">Fecha</label>
                <input
                  type="date"
                  value={blockDate}
                  onChange={e => setBlockDate(e.target.value)}
                  className="w-full bg-[#0F0F0F] border border-[#2A2A2A] text-white text-sm px-3 py-2.5 rounded-xl focus:outline-none focus:border-[#8B6F47]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#6A6A6A] mb-1.5 uppercase tracking-wide">Hora</label>
                <select
                  value={blockTime}
                  onChange={e => setBlockTime(e.target.value)}
                  className="w-full bg-[#0F0F0F] border border-[#2A2A2A] text-white text-sm px-3 py-2.5 rounded-xl focus:outline-none focus:border-[#8B6F47]"
                >
                  <option value="">Selecciona hora</option>
                  {Array.from({ length: 18 }, (_, i) => {
                    const h = 10 + Math.floor(i / 2)
                    const m = i % 2 === 0 ? '00' : '30'
                    if (h >= 19) return null
                    return <option key={i} value={`${String(h).padStart(2,'0')}:${m}`}>{String(h).padStart(2,'0')}:{m}</option>
                  })}
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#6A6A6A] mb-1.5 uppercase tracking-wide">Motivo (opcional)</label>
                <input
                  type="text"
                  value={blockReason}
                  onChange={e => setBlockReason(e.target.value)}
                  placeholder="Vacaciones, cita personal..."
                  className="w-full bg-[#0F0F0F] border border-[#2A2A2A] text-white text-sm px-3 py-2.5 rounded-xl focus:outline-none focus:border-[#8B6F47]"
                />
              </div>
              <button
                onClick={handleBlock}
                disabled={!blockDate || !blockTime}
                className="w-full py-2.5 bg-[#8B6F47] text-white text-sm rounded-xl hover:bg-[#7A5F3A] transition disabled:opacity-40 flex items-center justify-center gap-2"
              >
                <Plus size={14} /> Bloquear horario
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SERVICES, ALL_TIME_SLOTS } from '../../lib/services'
import { saveBooking } from '../../lib/storage'

const EMPTY = { clientName: '', clientPhone: '', clientEmail: '', dogName: '', dogBreed: '', notes: '', serviceId: '', date: '', time: '' }

export default function NuevaReserva() {
  const navigate = useNavigate()
  const [form, setForm] = useState(EMPTY)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const set = (field: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [field]: e.target.value }))

  const selectedService = SERVICES.find(s => s.id === form.serviceId)

  const validSlots = selectedService
    ? ALL_TIME_SLOTS.filter(slot => {
        const [h, m] = slot.split(':').map(Number)
        return h * 60 + m + selectedService.duration <= 19 * 60
      })
    : ALL_TIME_SLOTS

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.clientName || !form.clientPhone || !form.dogName || !form.serviceId || !form.date || !form.time) {
      setError('Por favor, rellena todos los campos obligatorios.')
      return
    }
    setError('')
    setLoading(true)
    const service = SERVICES.find(s => s.id === form.serviceId)!
    saveBooking({
      clientName: form.clientName,
      clientPhone: form.clientPhone,
      clientEmail: form.clientEmail,
      dogName: form.dogName,
      dogBreed: form.dogBreed,
      notes: form.notes,
      service,
      date: form.date,
      time: form.time,
      status: 'confirmed',
    })
    setTimeout(() => {
      setLoading(false)
      navigate('/admin/reservas')
    }, 500)
  }

  const labelCls = 'block text-[10px] uppercase tracking-widest font-semibold text-[#8B6F47] mb-1.5'
  const inputCls = 'w-full px-4 py-2.5 rounded-xl border border-[#E8E0D6] bg-[#FAF8F5] text-sm text-[#1A1A1A] focus:outline-none focus:border-[#8B6F47] focus:ring-1 focus:ring-[#8B6F47]/20 transition'
  const sectionTitle = (t: string) => (
    <div className="flex items-center gap-3 mb-4">
      <span className="text-[10px] uppercase tracking-widest font-bold text-[#8B6F47]">{t}</span>
      <div className="flex-1 h-px bg-[#F0EBE3]" />
    </div>
  )

  return (
    <div className="max-w-2xl space-y-5">
      <div>
        <h2 className="font-serif text-2xl font-medium text-[#1A1A1A]">Nueva reserva</h2>
        <p className="text-sm text-[#6B5B4E] mt-1">Crea una reserva manual para un cliente.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-2xl border border-[#F0EBE3] shadow-sm p-6 space-y-6">

          {/* Sección 1: Datos del cliente */}
          {sectionTitle('Datos del cliente')}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Nombre completo *</label>
              <input className={inputCls} placeholder="María García" value={form.clientName} onChange={set('clientName')} />
            </div>
            <div>
              <label className={labelCls}>Teléfono *</label>
              <input className={inputCls} type="tel" placeholder="+34 600 000 000" value={form.clientPhone} onChange={set('clientPhone')} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Email</label>
            <input className={inputCls} type="email" placeholder="maria@ejemplo.com" value={form.clientEmail} onChange={set('clientEmail')} />
          </div>

          {/* Sección 2: Datos del perro */}
          {sectionTitle('Datos del perro')}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Nombre del perro *</label>
              <input className={inputCls} placeholder="Luna" value={form.dogName} onChange={set('dogName')} />
            </div>
            <div>
              <label className={labelCls}>Raza</label>
              <input className={inputCls} placeholder="Labrador, Golden..." value={form.dogBreed} onChange={set('dogBreed')} />
            </div>
          </div>

          {/* Sección 3: Servicio y fecha */}
          {sectionTitle('Servicio y fecha')}
          <div>
            <label className={labelCls}>Servicio *</label>
            <select className={inputCls} value={form.serviceId} onChange={set('serviceId')}>
              <option value="">Selecciona un servicio</option>
              {SERVICES.map(s => (
                <option key={s.id} value={s.id}>{s.name} — desde {s.price}€</option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelCls}>Fecha *</label>
            <input
              className={inputCls}
              type="date"
              value={form.date}
              min={new Date().toISOString().split('T')[0]}
              onChange={set('date')}
            />
          </div>

          {form.date && (
            <div>
              <label className={labelCls}>Hora *</label>
              <div className="grid grid-cols-4 gap-2">
                {validSlots.map(slot => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setForm(f => ({ ...f, time: slot }))}
                    className={`py-2.5 rounded-xl text-sm font-medium border transition-all duration-150 ${
                      form.time === slot
                        ? 'bg-[#8B6F47] text-white border-[#8B6F47]'
                        : 'bg-[#FAF8F5] text-[#1A1A1A] border-[#E8E0D6] hover:border-[#8B6F47]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Notas */}
          <div>
            <label className={labelCls}>Notas especiales</label>
            <textarea
              className={`${inputCls} resize-none`}
              rows={3}
              placeholder="Alergias, comportamiento, peticiones especiales..."
              value={form.notes}
              onChange={set('notes')}
            />
          </div>

          {error && (
            <p className="text-sm text-red-500 bg-red-50 px-4 py-2.5 rounded-xl">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#8B6F47] text-white text-sm font-semibold rounded-xl hover:bg-[#7A5F3A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Guardando...' : 'Confirmar reserva'}
          </button>

          <p className="text-center text-xs text-[#9A9A9A]">Al crear la reserva, el estado inicial será «Confirmada».</p>
        </div>
      </form>
    </div>
  )
}

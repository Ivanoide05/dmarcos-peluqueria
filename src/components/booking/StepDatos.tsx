import { motion } from 'framer-motion'
import { ChevronLeft, Loader2 } from 'lucide-react'
import type { BookingFormData, Service } from '../../lib/types'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

interface Props {
  data: BookingFormData
  service: Service
  date: string
  time: string
  loading: boolean
  onChange: (data: BookingFormData) => void
  onConfirm: () => void
  onBack: () => void
}

const Input = ({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) => (
  <div>
    <label className="block text-xs font-medium text-[#6B5B4E] mb-1.5 uppercase tracking-wide">{label}</label>
    <input
      className="w-full px-4 py-3 rounded-xl border border-[#E8E0D6] bg-[#FAF8F5] text-[#1A1A1A] text-sm focus:outline-none focus:border-[#8B6F47] focus:ring-1 focus:ring-[#8B6F47]/30 transition"
      {...props}
    />
  </div>
)

export default function StepDatos({ data, service, date, time, loading, onChange, onConfirm, onBack }: Props) {
  const update = (field: keyof BookingFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    onChange({ ...data, [field]: e.target.value })

  const isValid = data.clientName.trim() && data.clientPhone.trim() && data.dogName.trim()

  return (
    <div className="p-8">
      <button onClick={onBack} className="text-sm text-[#8B6F47] mb-6 flex items-center gap-1 hover:underline">
        <ChevronLeft size={14} /> Volver
      </button>

      {/* Resumen */}
      <div className="bg-[#F0EBE3] rounded-2xl p-4 mb-8 flex flex-col sm:flex-row gap-3 justify-between text-sm">
        <div>
          <span className="text-[#8B6F47] font-medium">{service.name}</span>
          <span className="text-[#6B5B4E] mx-2">·</span>
          <span className="text-[#6B5B4E] capitalize">
            {format(new Date(date + 'T12:00:00'), "EEE d MMM", { locale: es })}
          </span>
        </div>
        <span className="font-semibold text-[#1A1A1A]">{time}h</span>
      </div>

      <h2 className="font-serif text-2xl font-medium text-[#1A1A1A] mb-6">Tus datos</h2>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Tu nombre *" placeholder="María García" value={data.clientName} onChange={update('clientName')} required />
          <Input label="Teléfono *" placeholder="+34 600 000 000" type="tel" value={data.clientPhone} onChange={update('clientPhone')} required />
        </div>
        <Input label="Email" placeholder="maria@ejemplo.com" type="email" value={data.clientEmail} onChange={update('clientEmail')} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Nombre del perro *" placeholder="Luna" value={data.dogName} onChange={update('dogName')} required />
          <Input label="Raza" placeholder="Labrador, Golden..." value={data.dogBreed} onChange={update('dogBreed')} />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#6B5B4E] mb-1.5 uppercase tracking-wide">Notas adicionales</label>
          <textarea
            className="w-full px-4 py-3 rounded-xl border border-[#E8E0D6] bg-[#FAF8F5] text-[#1A1A1A] text-sm focus:outline-none focus:border-[#8B6F47] focus:ring-1 focus:ring-[#8B6F47]/30 transition resize-none"
            rows={3}
            placeholder="Alergias, comportamiento especial, peticiones..."
            value={data.notes}
            onChange={update('notes')}
          />
        </div>

        <motion.button
          whileHover={isValid ? { scale: 1.02 } : {}}
          whileTap={isValid ? { scale: 0.98 } : {}}
          disabled={!isValid || loading}
          onClick={onConfirm}
          className={`w-full py-4 rounded-2xl text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
            isValid && !loading
              ? 'bg-[#1A1A1A] text-white hover:bg-[#8B6F47]'
              : 'bg-[#E8E0D6] text-[#9A9A9A] cursor-not-allowed'
          }`}
        >
          {loading ? <><Loader2 size={16} className="animate-spin" /> Confirmando...</> : 'Confirmar reserva'}
        </motion.button>
      </motion.div>
    </div>
  )
}

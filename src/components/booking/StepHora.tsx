import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft } from 'lucide-react'
import { getAvailableSlots } from '../../lib/api'

interface Props {
  date: string
  selected: string
  serviceDuration: number
  onSelect: (time: string) => void
  onBack: () => void
}

export default function StepHora({ date, selected, serviceDuration, onSelect, onBack }: Props) {
  const [slots, setSlots] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getAvailableSlots(date).then(s => {
      // Filtrar slots donde la duración del servicio no excede el horario
      const valid = s.filter(slot => {
        const [h, m] = slot.split(':').map(Number)
        const endMinutes = h * 60 + m + serviceDuration
        return endMinutes <= 19 * 60
      })
      setSlots(valid)
      setLoading(false)
    })
  }, [date, serviceDuration])

  return (
    <div className="p-8">
      <button onClick={onBack} className="text-sm text-[#8B6F47] mb-6 flex items-center gap-1 hover:underline">
        <ChevronLeft size={14} /> Volver
      </button>
      <h2 className="font-serif text-2xl font-medium text-[#1A1A1A] mb-2">Elige la hora</h2>
      <p className="text-sm text-[#6B5B4E] mb-8">Horario: lunes a viernes, 10:00–19:00.</p>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-8 h-8 border-2 border-[#8B6F47] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : slots.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-[#6B5B4E] mb-4">No hay horas disponibles para esta fecha.</p>
          <button onClick={onBack} className="text-sm text-[#8B6F47] underline">Elige otro día</button>
        </div>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {slots.map((slot, i) => (
            <motion.button
              key={slot}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03, duration: 0.3 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelect(slot)}
              className={`py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                selected === slot
                  ? 'bg-[#1A1A1A] text-white shadow-sm'
                  : 'bg-[#F0EBE3] text-[#1A1A1A] hover:bg-[#E8E0D6]'
              }`}
            >
              {slot}
            </motion.button>
          ))}
        </div>
      )}
    </div>
  )
}

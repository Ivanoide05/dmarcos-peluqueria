import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { addMonths, format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday, isBefore, startOfDay, getDay } from 'date-fns'
import { es } from 'date-fns/locale'

interface Props {
  selected: string
  onSelect: (date: string) => void
  onBack: () => void
}

export default function StepFecha({ selected, onSelect, onBack }: Props) {
  const [viewMonth, setViewMonth] = useState(() => {
    const d = new Date()
    if (d.getHours() >= 18) return addMonths(d, 0)
    return d
  })

  const today = startOfDay(new Date())
  const monthStart = startOfMonth(viewMonth)
  const monthEnd = endOfMonth(viewMonth)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const weekDayOffset = (getDay(monthStart) + 6) % 7 // L=0

  const isDisabled = (day: Date) => {
    const d = getDay(day)
    return isBefore(day, today) || d === 0 || d === 6
  }

  return (
    <div className="p-8">
      <button onClick={onBack} className="text-sm text-[#8B6F47] mb-6 flex items-center gap-1 hover:underline">
        <ChevronLeft size={14} /> Volver
      </button>
      <h2 className="font-serif text-2xl font-medium text-[#1A1A1A] mb-2">Elige la fecha</h2>
      <p className="text-sm text-[#6B5B4E] mb-8">Solo disponible de lunes a viernes.</p>

      {/* Month nav */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setViewMonth(m => addMonths(m, -1))}
          disabled={isBefore(addMonths(viewMonth, -1), startOfMonth(today))}
          className="p-2 rounded-full hover:bg-[#F0EBE3] disabled:opacity-30 transition"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="font-medium text-[#1A1A1A] capitalize">
          {format(viewMonth, 'MMMM yyyy', { locale: es })}
        </span>
        <button
          onClick={() => setViewMonth(m => addMonths(m, 1))}
          className="p-2 rounded-full hover:bg-[#F0EBE3] transition"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-2">
        {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map(d => (
          <div key={d} className="text-center text-xs font-medium text-[#9A9A9A] py-2">{d}</div>
        ))}
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: weekDayOffset }).map((_, i) => <div key={`e-${i}`} />)}
        {days.map(day => {
          const disabled = isDisabled(day)
          const sel = selected === format(day, 'yyyy-MM-dd')
          const todayDay = isToday(day)
          return (
            <motion.button
              key={day.toISOString()}
              whileTap={!disabled ? { scale: 0.9 } : {}}
              disabled={disabled}
              onClick={() => onSelect(format(day, 'yyyy-MM-dd'))}
              className={`aspect-square flex items-center justify-center text-sm rounded-xl font-medium transition-all duration-200 ${
                sel ? 'bg-[#1A1A1A] text-white' :
                todayDay && !disabled ? 'bg-[#8B6F47]/15 text-[#8B6F47]' :
                disabled ? 'text-[#C8C8C8] cursor-not-allowed' :
                'hover:bg-[#F0EBE3] text-[#1A1A1A]'
              }`}
            >
              {format(day, 'd')}
            </motion.button>
          )
        })}
      </div>

      {selected && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 text-center text-sm text-[#8B6F47] font-medium"
        >
          Fecha seleccionada: {format(new Date(selected + 'T12:00:00'), "EEEE d 'de' MMMM", { locale: es })}
        </motion.div>
      )}
    </div>
  )
}

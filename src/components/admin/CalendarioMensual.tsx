import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Booking } from '../../lib/types'

const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
const MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']

interface Props {
  bookings: Booking[]
  onDaySelect?: (date: string) => void
  selectedDate?: string
}

export default function CalendarioMensual({ bookings, onDaySelect, selectedDate }: Props) {
  const today = new Date()
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1))

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()

  // First day of month (0=Sun → normalize to Mon=0)
  const firstDow = (new Date(year, month, 1).getDay() + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1))
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1))

  const bookingsByDate = bookings.reduce<Record<string, number>>((acc, b) => {
    if (b.status !== 'cancelled') acc[b.date] = (acc[b.date] || 0) + 1
    return acc
  }, {})

  const isToday = (day: number) => {
    return today.getFullYear() === year && today.getMonth() === month && today.getDate() === day
  }

  const toDateStr = (day: number) => `${year}-${String(month + 1).padStart(2,'0')}-${String(day).padStart(2,'0')}`

  const cells: (number | null)[] = [
    ...Array.from({ length: firstDow }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  // Pad to complete last row
  while (cells.length % 7 !== 0) cells.push(null)

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-[#F0EBE3] p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-[#F0EBE3] transition text-[#6B5B4E]">
          <ChevronLeft size={16} />
        </button>
        <h3 className="font-medium text-[#1A1A1A] text-sm capitalize">
          {MESES[month]} {year}
        </h3>
        <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-[#F0EBE3] transition text-[#6B5B4E]">
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-2">
        {DIAS.map(d => (
          <div key={d} className="text-center text-[10px] font-semibold uppercase tracking-wide text-[#9A9A9A] py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Cells */}
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} />
          const dateStr = toDateStr(day)
          const count = bookingsByDate[dateStr] || 0
          const isSelected = selectedDate === dateStr
          const isTodayDay = isToday(day)

          return (
            <button
              key={dateStr}
              onClick={() => onDaySelect?.(dateStr)}
              className={`
                relative flex flex-col items-center justify-center aspect-square rounded-xl text-sm transition-all duration-150
                ${isSelected ? 'bg-[#8B6F47] text-white' : isTodayDay ? 'bg-[#8B6F47]/10 text-[#8B6F47] font-bold' : 'text-[#1A1A1A] hover:bg-[#F0EBE3]'}
              `}
            >
              {day}
              {count > 0 && (
                <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-[#8B6F47]'}`} />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

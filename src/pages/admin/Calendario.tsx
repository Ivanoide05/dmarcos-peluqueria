import { useState } from 'react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { CalendarDays } from 'lucide-react'
import { getBookings } from '../../lib/storage'
import CalendarioMensual from '../../components/admin/CalendarioMensual'
import StatusBadge from '../../components/admin/StatusBadge'

export default function Calendario() {
  const bookings = getBookings()
  const [selectedDate, setSelectedDate] = useState<string>('')

  const dayBookings = selectedDate
    ? bookings
        .filter(b => b.date === selectedDate)
        .sort((a, b) => a.time.localeCompare(b.time))
    : []

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="font-serif text-2xl font-medium text-[#1A1A1A]">Calendario</h2>
        <p className="text-sm text-[#6B5B4E] mt-1">Vista mensual de todas las reservas. Selecciona un día para gestionar sus citas.</p>
      </div>

      <CalendarioMensual
        bookings={bookings}
        selectedDate={selectedDate}
        onDaySelect={d => setSelectedDate(d === selectedDate ? '' : d)}
      />

      {/* Panel del día */}
      <div className="bg-white rounded-2xl shadow-sm border border-[#F0EBE3] p-5">
        {!selectedDate ? (
          <div className="py-12 text-center text-[#9A9A9A]">
            <CalendarDays size={32} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm">Selecciona un día en el calendario para ver sus citas.</p>
          </div>
        ) : (
          <>
            <h3 className="font-medium text-[#1A1A1A] mb-4 capitalize">
              {format(new Date(selectedDate + 'T12:00'), "EEEE d 'de' MMMM", { locale: es })}
              <span className="ml-2 text-xs font-normal text-[#9A9A9A]">({dayBookings.length} cita{dayBookings.length !== 1 ? 's' : ''})</span>
            </h3>

            {dayBookings.length === 0 ? (
              <p className="text-sm text-[#9A9A9A] text-center py-6">No hay citas para este día.</p>
            ) : (
              <div className="space-y-3">
                {dayBookings.map(b => (
                  <div key={b.id} className="flex items-center gap-4 p-3 rounded-xl bg-[#FAF8F5] border border-[#F0EBE3]">
                    <div className="text-center min-w-[48px]">
                      <p className="text-base font-bold text-[#8B6F47]">{b.time}</p>
                      <p className="text-[10px] text-[#9A9A9A]">h</p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#1A1A1A]">
                        {b.clientName} <span className="text-[#8B6F47]">— {b.dogName}</span>
                        {b.dogBreed && <span className="text-[#9A9A9A] text-xs font-normal ml-1">({b.dogBreed})</span>}
                      </p>
                      <p className="text-xs text-[#9A9A9A]">{b.service.name} · {b.clientPhone}</p>
                    </div>
                    <StatusBadge status={b.status} size="sm" />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

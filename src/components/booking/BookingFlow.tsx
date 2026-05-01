import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Service, BookingFormData, WizardStep } from '../../lib/types'
import StepServicio from './StepServicio'
import StepFecha from './StepFecha'
import StepHora from './StepHora'
import StepDatos from './StepDatos'
import StepConfirmacion from './StepConfirmacion'
import { createBooking } from '../../lib/api'
import { Check } from 'lucide-react'

const STEPS = ['Servicio', 'Fecha', 'Hora', 'Datos', 'Confirmar']

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
}

export default function BookingFlow() {
  const [step, setStep] = useState<WizardStep>(1)
  const [dir, setDir] = useState(1)
  const [service, setService] = useState<Service | null>(null)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [formData, setFormData] = useState<BookingFormData>({
    clientName: '', clientPhone: '', clientEmail: '',
    dogName: '', dogBreed: '', notes: '',
  })
  const [confirmedId, setConfirmedId] = useState('')
  const [loading, setLoading] = useState(false)

  const goTo = (next: WizardStep) => {
    setDir(next > step ? 1 : -1)
    setStep(next)
  }

  const handleConfirm = async () => {
    if (!service) return
    setLoading(true)
    try {
      const booking = await createBooking({
        service,
        date,
        time,
        ...formData,
        status: 'pending',
      })
      setConfirmedId(booking.id)
      setDir(1)
      setStep(5)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-[#8B6F47] mb-2 font-medium">Reserva tu cita</p>
          <h1 className="font-serif text-4xl font-medium text-[#1A1A1A]">D'Marcos Peluquería Canina</h1>
        </div>

        {/* Stepper */}
        {step < 5 && (
          <div className="flex items-center justify-center mb-10 gap-0">
            {STEPS.slice(0, 4).map((label, i) => {
              const s = (i + 1) as WizardStep
              const done = step > s
              const active = step === s
              return (
                <div key={label} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 ${
                      done ? 'bg-[#8B6F47] text-white' :
                      active ? 'bg-[#1A1A1A] text-white' :
                      'bg-[#E8E0D6] text-[#9A9A9A]'
                    }`}>
                      {done ? <Check size={14} /> : s}
                    </div>
                    <span className={`text-[10px] mt-1 font-medium ${active ? 'text-[#1A1A1A]' : 'text-[#9A9A9A]'}`}>{label}</span>
                  </div>
                  {i < 3 && <div className={`w-10 md:w-16 h-px mb-4 mx-1 transition-colors duration-300 ${done ? 'bg-[#8B6F47]' : 'bg-[#E8E0D6]'}`} />}
                </div>
              )
            })}
          </div>
        )}

        {/* Steps */}
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step}
              custom={dir}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {step === 1 && (
                <StepServicio
                  selected={service}
                  onSelect={s => { setService(s); goTo(2) }}
                />
              )}
              {step === 2 && (
                <StepFecha
                  selected={date}
                  onSelect={d => { setDate(d); goTo(3) }}
                  onBack={() => goTo(1)}
                />
              )}
              {step === 3 && (
                <StepHora
                  date={date}
                  selected={time}
                  serviceDuration={service?.duration ?? 60}
                  onSelect={t => { setTime(t); goTo(4) }}
                  onBack={() => goTo(2)}
                />
              )}
              {step === 4 && (
                <StepDatos
                  data={formData}
                  service={service!}
                  date={date}
                  time={time}
                  loading={loading}
                  onChange={setFormData}
                  onConfirm={handleConfirm}
                  onBack={() => goTo(3)}
                />
              )}
              {step === 5 && (
                <StepConfirmacion
                  bookingId={confirmedId}
                  service={service!}
                  date={date}
                  time={time}
                  clientName={formData.clientName}
                  dogName={formData.dogName}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

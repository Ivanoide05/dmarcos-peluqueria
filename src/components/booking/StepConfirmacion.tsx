import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CheckCircle, Calendar, Clock, MessageCircle } from 'lucide-react'
import type { Service } from '../../lib/types'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

interface Props {
  bookingId: string
  service: Service
  date: string
  time: string
  clientName: string
  dogName: string
}

export default function StepConfirmacion({ bookingId, service, date, time, clientName, dogName }: Props) {
  return (
    <div className="p-10 text-center">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6"
      >
        <CheckCircle size={36} className="text-green-500" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <h2 className="font-serif text-3xl font-medium text-[#1A1A1A] mb-2">Reserva confirmada</h2>
        <p className="text-[#6B5B4E] mb-8">
          Hola {clientName}, hemos recibido tu solicitud para {dogName}.
        </p>

        {/* Detalles */}
        <div className="bg-[#F0EBE3] rounded-2xl p-6 text-left mb-8 space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <div className="w-8 h-8 bg-[#8B6F47]/15 rounded-full flex items-center justify-center">
              <Calendar size={14} className="text-[#8B6F47]" />
            </div>
            <div>
              <div className="text-xs text-[#8B6F47] uppercase tracking-wide font-medium">Fecha</div>
              <div className="text-[#1A1A1A] font-medium capitalize">
                {format(new Date(date + 'T12:00:00'), "EEEE d 'de' MMMM 'de' yyyy", { locale: es })}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="w-8 h-8 bg-[#8B6F47]/15 rounded-full flex items-center justify-center">
              <Clock size={14} className="text-[#8B6F47]" />
            </div>
            <div>
              <div className="text-xs text-[#8B6F47] uppercase tracking-wide font-medium">Hora</div>
              <div className="text-[#1A1A1A] font-medium">{time}h · {service.name}</div>
            </div>
          </div>
        </div>

        <p className="text-sm text-[#6B5B4E] mb-2">
          Marcos te contactará para confirmar la cita.
        </p>
        <p className="text-xs text-[#9A9A9A] mb-8">Referencia: <span className="font-mono">{bookingId}</span></p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="https://wa.me/34600000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white rounded-full text-sm font-medium hover:bg-[#1ebe57] transition-colors"
          >
            <MessageCircle size={16} />
            Confirmar por WhatsApp
          </a>
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 border border-[#E8E0D6] text-[#6B5B4E] rounded-full text-sm hover:border-[#8B6F47] transition-colors"
          >
            Volver al inicio
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

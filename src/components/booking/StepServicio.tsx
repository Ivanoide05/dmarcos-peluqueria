import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import type { Service } from '../../lib/types'
import { SERVICES } from '../../lib/services'

interface Props {
  selected: Service | null
  onSelect: (service: Service) => void
}

export default function StepServicio({ selected, onSelect }: Props) {
  return (
    <div className="p-8">
      <h2 className="font-serif text-2xl font-medium text-[#1A1A1A] mb-2">¿Qué servicio necesitas?</h2>
      <p className="text-sm text-[#6B5B4E] mb-8">Selecciona el servicio para tu mascota.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SERVICES.map((service, i) => (
          <motion.button
            key={service.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(service)}
            className={`text-left rounded-2xl p-5 border-2 transition-all duration-200 ${
              selected?.id === service.id
                ? 'border-[#8B6F47] bg-[#8B6F47]/5'
                : 'border-[#E8E0D6] hover:border-[#C4A882] bg-white'
            } ${service.featured ? 'relative' : ''}`}
          >
            {service.featured && (
              <span className="absolute top-3 right-3 text-[9px] uppercase tracking-widest text-[#8B6F47] font-bold bg-[#8B6F47]/10 px-2 py-0.5 rounded-full">
                Popular
              </span>
            )}
            <p className="text-[10px] uppercase tracking-widest text-[#8B6F47] font-medium mb-1">{service.tagline}</p>
            <h3 className="font-medium text-[#1A1A1A] text-base mb-1">{service.name}</h3>
            <p className="text-xs text-[#6B5B4E] mb-4 leading-relaxed">{service.description}</p>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#1A1A1A]">desde {service.price}€</span>
              <span className="flex items-center gap-1 text-xs text-[#8B6F47]">
                <Clock size={11} />
                {service.duration >= 60
                  ? `${Math.floor(service.duration / 60)}h${service.duration % 60 ? ` ${service.duration % 60}min` : ''}`
                  : `${service.duration}min`}
              </span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

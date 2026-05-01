import { motion, type Variants } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Clock } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { SERVICES } from '../../lib/services'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
}

export default function Servicios() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.1 })

  return (
    <section id="servicios" ref={ref} className="py-24 px-6 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-[#8B6F47] mb-3 font-medium">Servicios</p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-[#1A1A1A]">
            Todo lo que tu perro necesita.
          </h2>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map(service => (
            <motion.div
              key={service.id}
              variants={item}
              whileHover={{ y: -4 }}
              className={`relative rounded-2xl p-7 transition-shadow duration-300 hover:shadow-xl cursor-default ${
                service.featured
                  ? 'bg-[#1A1A1A] text-[#FAF8F5]'
                  : 'bg-[#F0EBE3] text-[#1A1A1A]'
              }`}
            >
              {service.featured && (
                <span className="absolute top-5 right-5 text-[10px] uppercase tracking-widest text-[#8B6F47] font-semibold">
                  Más popular
                </span>
              )}
              <p className={`text-xs uppercase tracking-[0.2em] mb-2 font-medium ${service.featured ? 'text-[#8B6F47]' : 'text-[#8B6F47]'}`}>
                {service.tagline}
              </p>
              <h3 className="font-serif text-xl font-semibold mb-3">{service.name}</h3>
              <p className={`text-sm leading-relaxed mb-5 ${service.featured ? 'text-[#C8C8C8]' : 'text-[#6B5B4E]'}`}>
                {service.description}
              </p>
              <div className={`flex items-center justify-between text-sm ${service.featured ? 'text-[#9A9A9A]' : 'text-[#8B6F47]'}`}>
                <span className="font-semibold text-lg">{service.featured ? <span className="text-white">{service.price}€</span> : `${service.price}€`}</span>
                <span className="flex items-center gap-1.5 text-xs">
                  <Clock size={13} />
                  {service.duration >= 60 ? `${service.duration / 60}h${service.duration % 60 ? ` ${service.duration % 60}min` : ''}` : `${service.duration}min`}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-[#6B5B4E] mb-4 text-sm">Precios orientativos — pueden variar según raza y tamaño</p>
          <Link
            to="/reservas"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#1A1A1A] text-[#FAF8F5] rounded-full text-sm font-medium hover:bg-[#8B6F47] transition-colors duration-300"
          >
            Reservar ahora
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useInView } from '../../hooks/useInView'

export default function CTAFinal() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.2 })

  return (
    <section ref={ref} className="relative py-32 px-6 overflow-hidden">
      {/* Fondo imagen con overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/imagen_12.jpg"
          alt="D'Marcos Peluquería Canina Madrid"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#1A1A1A]/75" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs uppercase tracking-[0.25em] text-[#8B6F47] mb-4 font-medium">
            Tu próxima cita
          </p>
          <h2 className="font-serif text-4xl md:text-6xl font-medium text-white leading-[1.1] mb-6">
            Dale a tu perro<br />
            <em className="text-[#D4C4B0]">el cuidado que merece.</em>
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-lg mx-auto">
            Reserva en menos de 2 minutos. Sin esperas, sin complicaciones.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/reservas"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#FAF8F5] text-[#1A1A1A] text-sm font-semibold rounded-full hover:bg-white hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Reservar cita ahora
            </Link>
            <a
              href="https://wa.me/34600000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 border border-white/40 text-white text-sm font-medium rounded-full hover:border-white hover:bg-white/10 transition-all duration-300"
            >
              Preguntar por WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

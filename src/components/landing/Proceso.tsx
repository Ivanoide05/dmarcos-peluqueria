import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

const PASOS = [
  {
    num: '01',
    title: 'Reserva tu cita',
    desc: 'Elige el servicio, la fecha y la hora que mejor te venga. En menos de 2 minutos.',
  },
  {
    num: '02',
    title: 'Trae a tu perro',
    desc: 'Llegad tranquilos. Marcos recibirá a tu mascota con paciencia y sin prisas.',
  },
  {
    num: '03',
    title: 'Mimos profesionales',
    desc: 'Baño, secado, corte… todo con productos de calidad y máximo cuidado.',
  },
  {
    num: '04',
    title: 'Lo recoges contento',
    desc: 'Tu perro sale perfecto y relajado. Tú sales satisfecho y con ganas de repetir.',
  },
]

export default function Proceso() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.1 })

  return (
    <section ref={ref} className="py-24 px-6 bg-[#1A1A1A]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-[#8B6F47] mb-3 font-medium">El proceso</p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-[#FAF8F5]">
            Así de sencillo.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PASOS.map((paso, i) => (
            <motion.div
              key={paso.num}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Línea conectora */}
              {i < PASOS.length - 1 && (
                <div className="hidden lg:block absolute top-7 left-full w-full h-px bg-[#2A2A2A] z-0" />
              )}
              <div className="relative z-10">
                <div className="font-serif text-5xl font-bold text-[#8B6F47]/30 mb-4 leading-none">{paso.num}</div>
                <h3 className="font-serif text-xl font-medium text-[#FAF8F5] mb-3">{paso.title}</h3>
                <p className="text-sm text-[#9A9A9A] leading-relaxed">{paso.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

export default function BloqueEmocional() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.2 })

  return (
    <section id="emocional" ref={ref} className="py-28 px-6 bg-[#FAF8F5]">
      <div className="max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-xs uppercase tracking-[0.25em] text-[#8B6F47] mb-6 font-medium"
        >
          Por qué elegirnos
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl md:text-6xl font-medium text-[#1A1A1A] leading-[1.1] mb-8"
        >
          Sabemos que tu perro<br />
          <em className="text-[#8B6F47]">no es solo una mascota.</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-[#6B5B4E] text-xl leading-relaxed max-w-2xl mx-auto"
        >
          En D'Marcos tratamos a cada animal con la paciencia, el cuidado y el mimo que merece.
          Sin carreras, sin estrés. A tu perro le encantará venir.
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { value: '+300', label: 'Reseñas' },
            { value: '5★', label: 'Valoración media' },
            { value: '10+', label: 'Años de experiencia' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-serif text-3xl md:text-4xl font-semibold text-[#1A1A1A] mb-1">{stat.value}</div>
              <div className="text-xs uppercase tracking-widest text-[#8B6F47]">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

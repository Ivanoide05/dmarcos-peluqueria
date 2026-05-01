import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

const RESENAS = [
  {
    name: 'María G.',
    dog: 'Labrador, 3 años',
    text: 'Llevamos a Luna desde que era cachorra. Marcos la trata con una paciencia increíble. Sale perfecta y súper tranquila. No cambiaríamos por nada.',
    stars: 5,
  },
  {
    name: 'Carlos M.',
    dog: 'Golden, 5 años',
    text: 'El mejor peluquero canino de Madrid sin duda. Rocky es muy nervioso y con Marcos se queda completamente relajado. El resultado es impecable.',
    stars: 5,
  },
  {
    name: 'Ana P.',
    dog: 'Caniche, 2 años',
    text: 'Increíble trato, cuidado y profesionalidad. Reservar cita es muy fácil y siempre cumple con los horarios. Muy recomendable.',
    stars: 5,
  },
  {
    name: 'Laura R.',
    dog: 'Shih Tzu, 4 años',
    text: 'Llevamos 3 años viniendo y siempre salimos encantados. Marcos conoce a Mochi perfectamente y sabe exactamente cómo dejarlo.',
    stars: 5,
  },
  {
    name: 'David F.',
    dog: 'Border Collie, 6 años',
    text: 'Profesional, amable y muy cuidadoso. Nuestro perro tiene piel sensible y Marcos siempre usa los productos adecuados. Total confianza.',
    stars: 5,
  },
  {
    name: 'Sofía T.',
    dog: 'Maltés, 1 año',
    text: 'Primera vez con Coco y fue genial. Marcos fue muy paciente con ella al ser todavía cachorra. El corte quedó precioso. Volveremos seguro.',
    stars: 5,
  },
]

export default function Resenas() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.08 })

  return (
    <section id="resenas" ref={ref} className="py-24 px-6 bg-[#F0EBE3]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#8B6F47] mb-3 font-medium">Reseñas</p>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-[#1A1A1A]">
              Lo que dicen las familias.
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div>
              <div className="font-serif text-4xl font-bold text-[#1A1A1A]">5.0</div>
              <div className="text-yellow-500 text-sm">★★★★★</div>
            </div>
            <div className="text-sm text-[#6B5B4E]">
              <div className="font-medium">+300 reseñas</div>
              <div>en Google Maps</div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {RESENAS.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#FAF8F5] rounded-2xl p-6 flex flex-col gap-3"
            >
              <div className="text-yellow-500 text-sm">{'★'.repeat(r.stars)}</div>
              <p className="text-[#3A3A3A] text-sm leading-relaxed flex-1">"{r.text}"</p>
              <div>
                <div className="font-semibold text-[#1A1A1A] text-sm">{r.name}</div>
                <div className="text-xs text-[#8B6F47]">{r.dog}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

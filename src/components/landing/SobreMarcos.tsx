import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

export default function SobreMarcos() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.15 })

  return (
    <section id="marcos" ref={ref} className="py-24 px-6 bg-[#F0EBE3]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Imagen */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-2xl">
            <img
              src="/images/imagen_02.jpg"
              alt="Marcos, peluquero canino en Madrid"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
          </div>
          {/* Detalle decorativo */}
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#8B6F47]/10 rounded-2xl -z-10" />
          <div className="absolute -top-4 -left-4 w-20 h-20 bg-[#1A1A1A]/5 rounded-2xl -z-10" />
        </motion.div>

        {/* Texto */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs uppercase tracking-[0.25em] text-[#8B6F47] mb-4 font-medium">Sobre Marcos</p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-[#1A1A1A] leading-[1.1] mb-6">
            Una vocación,<br />
            <em className="text-[#8B6F47]">no solo un oficio.</em>
          </h2>
          <div className="space-y-4 text-[#6B5B4E] leading-relaxed">
            <p>
              Marcos lleva más de una década dedicado al cuidado de mascotas en Madrid. Lo que empezó como una pasión
              se convirtió en un negocio de confianza al que las familias madrileñas vuelven una y otra vez.
            </p>
            <p>
              Especialista en razas de todo tipo, sabe que cada perro tiene su carácter, su pelaje y sus necesidades.
              Trabaja con calma, sin prisas, asegurándose de que cada animal se sienta cómodo y tranquilo.
            </p>
            <p className="font-medium text-[#1A1A1A]">
              "Me importa más que el perro salga feliz que que salga perfectamente cortado."
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {['Trato personalizado', 'Sin estrés', 'Todas las razas', 'Cita previa'].map(tag => (
              <span
                key={tag}
                className="px-4 py-1.5 text-xs font-medium border border-[#8B6F47]/40 text-[#8B6F47] rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

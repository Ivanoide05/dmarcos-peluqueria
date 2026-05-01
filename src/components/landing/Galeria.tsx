import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { X } from 'lucide-react'

const IMAGES = [
  { src: '/images/imagen_04.jpg', alt: 'Perro en D\'Marcos Madrid' },
  { src: '/images/imagen_05.jpg', alt: 'Corte de pelo canino Madrid' },
  { src: '/images/imagen_06.jpg', alt: 'Peluquería canina premium Madrid' },
  { src: '/images/imagen_07.jpg', alt: 'Baño y corte canino' },
  { src: '/images/imagen_08.jpg', alt: 'Resultado baño y corte' },
  { src: '/images/imagen_09.jpg', alt: 'Estilismo canino Madrid' },
  { src: '/images/imagen_10.jpg', alt: 'Peluquería D\'Marcos' },
  { src: '/images/imagen_11.jpg', alt: 'Cuidado canino Madrid' },
  { src: '/images/marcos-01.jpg', alt: 'Trabajo de D\'Marcos' },
  { src: '/images/marcos-02.jpg', alt: 'Mascota feliz en D\'Marcos' },
  { src: '/images/marcos-03.jpg', alt: 'Peluquería canina profesional' },
]

export default function Galeria() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.05 })
  const [lightbox, setLightbox] = useState<string | null>(null)

  return (
    <section id="galeria" ref={ref} className="py-24 px-6 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-[#8B6F47] mb-3 font-medium">Galería</p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-[#1A1A1A]">
            El trabajo habla por sí solo.
          </h2>
        </motion.div>

        {/* Masonry grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {IMAGES.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.02 }}
              className="break-inside-avoid mb-3 overflow-hidden rounded-xl cursor-pointer"
              onClick={() => setLightbox(img.src)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full object-cover hover:brightness-105 transition-all duration-500"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={lightbox}
              alt="Galería D'Marcos"
              className="max-w-full max-h-[90vh] object-contain rounded-xl"
              onClick={e => e.stopPropagation()}
            />
            <button
              className="absolute top-4 right-4 text-white/70 hover:text-white"
              onClick={() => setLightbox(null)}
            >
              <X size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

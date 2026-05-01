import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const scrollToNext = () => {
    document.getElementById('emocional')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section ref={containerRef} className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Imagen de fondo con parallax */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 scale-110"
      >
        <img
          src="/images/backgroundbueno.png"
          alt="D'Marcos Peluquería Canina Madrid"
          className="w-full h-full object-cover object-center"
          style={{ objectPosition: 'center 30%' }}
          loading="eager"
        />
        {/* Overlay gradiente suave */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/40 via-[#1A1A1A]/20 to-[#1A1A1A]/60" />
      </motion.div>

      {/* Contenido */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 h-full flex flex-col justify-end pb-20 px-6 md:px-16 max-w-6xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[#D4C4B0] text-xs uppercase tracking-[0.25em] mb-4 font-medium">
            Madrid · Peluquería Canina Premium
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-medium text-white leading-[1.05] mb-6 max-w-2xl">
            Tu perro,<br />
            <em className="not-italic text-[#D4C4B0]">en las mejores</em><br />
            manos.
          </h1>
          <p className="text-white/70 text-lg max-w-md mb-10 leading-relaxed">
            Más de 300 familias confían en D'Marcos para cuidar a sus mascotas con dedicación y cariño.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/reservas"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#FAF8F5] text-[#1A1A1A] text-sm font-semibold rounded-full hover:bg-white hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Reservar cita
            </Link>
            <a
              href="https://wa.me/34600000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 border border-white/50 text-white text-sm font-medium rounded-full hover:border-white hover:bg-white/10 transition-all duration-300"
            >
              Hablar por WhatsApp
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Rating flotante */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute top-24 right-6 md:right-12 z-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-white text-center min-w-[90px]"
      >
        <div className="text-2xl font-serif font-bold">5.0</div>
        <div className="text-yellow-300 text-xs my-1">★★★★★</div>
        <div className="text-white/70 text-[10px] uppercase tracking-wider">+300 reseñas</div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToNext}
        style={{ opacity }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-white transition-colors"
        aria-label="Scroll"
      >
        <ChevronDown size={28} />
      </motion.button>
    </section>
  )
}

import Hero from '../components/landing/Hero'
import BloqueEmocional from '../components/landing/BloqueEmocional'
import SobreMarcos from '../components/landing/SobreMarcos'
import Servicios from '../components/landing/Servicios'
import Proceso from '../components/landing/Proceso'
import Galeria from '../components/landing/Galeria'
import Resenas from '../components/landing/Resenas'
import CTAFinal from '../components/landing/CTAFinal'

export default function Home() {
  return (
    <main>
      <Hero />
      <BloqueEmocional />
      <SobreMarcos />
      <Servicios />
      <Proceso />
      <Galeria />
      <Resenas />
      <CTAFinal />
    </main>
  )
}

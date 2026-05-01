import type { Service } from './types'

export const SERVICES: Service[] = [
  {
    id: 'bano',
    name: 'Baño Completo',
    tagline: 'Limpio de verdad',
    description: 'Baño, secado profesional y cepillado. Tu perro sale oliendo de maravilla.',
    price: 30,
    duration: 60,
  },
  {
    id: 'corte',
    name: 'Corte & Estilismo',
    tagline: 'A tu gusto',
    description: 'Corte personalizado según la raza, el pelaje y lo que tú nos pidas.',
    price: 40,
    duration: 75,
  },
  {
    id: 'bano-corte',
    name: 'Baño + Corte',
    tagline: 'El más completo',
    description: 'El servicio más solicitado. Baño, secado y corte completo. Sin sorpresas.',
    price: 60,
    duration: 120,
    featured: true,
  },
  {
    id: 'deslanado',
    name: 'Deslanado',
    tagline: 'Para los de doble capa',
    description: 'Tratamiento específico para razas con doble capa. Menos pelo en casa, más comodidad para él.',
    price: 50,
    duration: 90,
  },
  {
    id: 'tratamiento',
    name: 'Tratamiento Especial',
    tagline: 'Cuidado extra',
    description: 'Hidratación, piel sensible o antiparásitos. Lo que tu perro necesite.',
    price: 45,
    duration: 90,
  },
  {
    id: 'pack',
    name: 'Pack Completo',
    tagline: 'El mimo máximo',
    description: 'Baño, corte, deslanado, limpieza de oídos, corte de uñas y tratamiento. Todo incluido.',
    price: 80,
    duration: 150,
  },
]

// L-V 10:00–19:00, bloques de 30 min
export const TIME_SLOTS: string[] = []
for (let h = 10; h < 19; h++) {
  TIME_SLOTS.push(`${String(h).padStart(2, '0')}:00`)
  if (h < 18 || true) TIME_SLOTS.push(`${String(h).padStart(2, '0')}:30`)
}
// Filtrar solo hasta 19:00
const VALID_SLOTS = TIME_SLOTS.filter(t => {
  const [hh, mm] = t.split(':').map(Number)
  return hh < 19 || (hh === 19 && mm === 0)
})
export const ALL_TIME_SLOTS = VALID_SLOTS

export function isWeekday(date: Date): boolean {
  const day = date.getDay()
  return day >= 1 && day <= 5
}

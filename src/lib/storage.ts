import type { Booking, BookingStatus, BlockedSlot } from './types'
import { SERVICES } from './services'

const BOOKINGS_KEY = 'dmarcos_bookings'
const BLOCKED_KEY = 'dmarcos_blocked'

function generateId(prefix: string): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
  const rand = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  return `${prefix}-${Date.now()}-${rand}`
}

// ─── Bookings ───────────────────────────────────────────────────────────────

export function getBookings(): Booking[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY)
    return raw ? (JSON.parse(raw) as Booking[]) : []
  } catch {
    return []
  }
}

export function saveBooking(booking: Omit<Booking, 'id' | 'createdAt'>): Booking {
  const newBooking: Booking = {
    ...booking,
    id: generateId('dm'),
    createdAt: new Date().toISOString(),
  }
  const all = getBookings()
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify([...all, newBooking]))
  return newBooking
}

export function updateBooking(id: string, updates: Partial<Booking>): void {
  const all = getBookings().map(b => (b.id === id ? { ...b, ...updates } : b))
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(all))
}

export function updateBookingStatus(id: string, status: BookingStatus): void {
  updateBooking(id, { status })
}

export function deleteBooking(id: string): void {
  const all = getBookings().filter(b => b.id !== id)
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(all))
}

// ─── Blocked slots ───────────────────────────────────────────────────────────

export function getBlockedSlots(): BlockedSlot[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(BLOCKED_KEY)
    return raw ? (JSON.parse(raw) as BlockedSlot[]) : []
  } catch {
    return []
  }
}

export function blockSlot(slot: Omit<BlockedSlot, 'id'>): BlockedSlot {
  const newSlot: BlockedSlot = { ...slot, id: generateId('bl') }
  const all = getBlockedSlots()
  localStorage.setItem(BLOCKED_KEY, JSON.stringify([...all, newSlot]))
  return newSlot
}

export function unblockSlot(id: string): void {
  const all = getBlockedSlots().filter(s => s.id !== id)
  localStorage.setItem(BLOCKED_KEY, JSON.stringify(all))
}

// ─── Sample data ────────────────────────────────────────────────────────────

export function initSampleBookings(): void {
  if (typeof window === 'undefined') return
  if (localStorage.getItem(BOOKINGS_KEY)) return // ya inicializado

  const today = new Date()
  const d = (offsetDays: number) => {
    const dt = new Date(today)
    dt.setDate(dt.getDate() + offsetDays)
    // skip weekends
    while (dt.getDay() === 0 || dt.getDay() === 6) dt.setDate(dt.getDate() + 1)
    return dt.toISOString().split('T')[0]
  }

  const [bano, corte, banoCorte, deslanado, tratamiento, pack] = SERVICES

  const samples: Booking[] = [
    {
      id: 'dm-sample-001', clientName: 'Ana Martínez', clientPhone: '+34 612 111 222',
      clientEmail: 'ana@ejemplo.com', dogName: 'Luna', dogBreed: 'Golden Retriever',
      service: banoCorte, date: d(1), time: '10:00', notes: '', status: 'confirmed',
      createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    },
    {
      id: 'dm-sample-002', clientName: 'Carlos López', clientPhone: '+34 633 222 333',
      clientEmail: '', dogName: 'Max', dogBreed: 'Labrador',
      service: bano, date: d(1), time: '12:00', notes: 'Le gusta el agua', status: 'pending',
      createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    },
    {
      id: 'dm-sample-003', clientName: 'María García', clientPhone: '+34 644 333 444',
      clientEmail: 'maria@ejemplo.com', dogName: 'Coco', dogBreed: 'Caniche',
      service: corte, date: d(2), time: '11:00', notes: '', status: 'pending',
      createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    },
    {
      id: 'dm-sample-004', clientName: 'Pedro Sánchez', clientPhone: '+34 655 444 555',
      clientEmail: '', dogName: 'Toby', dogBreed: 'Husky',
      service: deslanado, date: d(3), time: '10:30', notes: 'Mucho pelo', status: 'pending',
      createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    },
    {
      id: 'dm-sample-005', clientName: 'Laura Fernández', clientPhone: '+34 666 555 666',
      clientEmail: 'laura@ejemplo.com', dogName: 'Nala', dogBreed: 'Border Collie',
      service: pack, date: d(5), time: '09:30', notes: '', status: 'confirmed',
      createdAt: new Date(Date.now() - 4 * 86400000).toISOString(),
    },
    {
      id: 'dm-sample-006', clientName: 'Javier Ruiz', clientPhone: '+34 677 666 777',
      clientEmail: '', dogName: 'Bruno', dogBreed: 'Pastor Alemán',
      service: tratamiento, date: d(-3), time: '11:30', notes: 'Piel sensible', status: 'completed',
      createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    },
    {
      id: 'dm-sample-007', clientName: 'Isabel Torres', clientPhone: '+34 688 777 888',
      clientEmail: 'isabel@ejemplo.com', dogName: 'Lola', dogBreed: 'Yorkshirre Terrier',
      service: bano, date: d(-5), time: '10:00', notes: '', status: 'completed',
      createdAt: new Date(Date.now() - 9 * 86400000).toISOString(),
    },
    {
      id: 'dm-sample-008', clientName: 'Roberto Díaz', clientPhone: '+34 699 888 999',
      clientEmail: '', dogName: 'Rocky', dogBreed: 'Bulldog Francés',
      service: banoCorte, date: d(-2), time: '13:00', notes: '', status: 'cancelled',
      createdAt: new Date(Date.now() - 6 * 86400000).toISOString(),
    },
  ]

  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(samples))
}

// ─── Availability ────────────────────────────────────────────────────────────

export function getOccupiedSlots(date: string): string[] {
  const bookings = getBookings()
    .filter(b => b.date === date && b.status !== 'cancelled')
    .map(b => b.time)
  const blocked = getBlockedSlots()
    .filter(s => s.date === date)
    .map(s => s.time)
  return [...new Set([...bookings, ...blocked])]
}

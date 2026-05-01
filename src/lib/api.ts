// API calls al backend Express — usa localStorage como fallback si el backend no está disponible
import type { Booking, BookingStatus, BlockedSlot } from './types'
import * as storage from './storage'

const BASE = '/api'
let useBackend = false // se activa automáticamente si el backend responde

async function checkBackend(): Promise<boolean> {
  try {
    const res = await fetch(`${BASE}/health`, { signal: AbortSignal.timeout(2000) })
    return res.ok
  } catch {
    return false
  }
}

// Detectar si hay backend al cargar
checkBackend().then(ok => { useBackend = ok })

// ─── Slots ────────────────────────────────────────────────────────────────────

export async function getAvailableSlots(date: string): Promise<string[]> {
  if (useBackend) {
    try {
      const res = await fetch(`${BASE}/slots?date=${date}`)
      if (res.ok) return res.json()
    } catch { /* fallback */ }
  }
  // localStorage fallback
  const { ALL_TIME_SLOTS, isWeekday } = await import('./services')
  const d = new Date(date + 'T12:00:00')
  if (!isWeekday(d)) return []
  const occupied = storage.getOccupiedSlots(date)
  return ALL_TIME_SLOTS.filter(slot => !occupied.includes(slot))
}

// ─── Bookings ─────────────────────────────────────────────────────────────────

export async function createBooking(data: Omit<Booking, 'id' | 'createdAt'>): Promise<Booking> {
  if (useBackend) {
    try {
      const res = await fetch(`${BASE}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) return res.json()
    } catch { /* fallback */ }
  }
  return storage.saveBooking(data)
}

export async function getAllBookings(): Promise<Booking[]> {
  if (useBackend) {
    try {
      const res = await fetch(`${BASE}/bookings`, {
        headers: { 'x-admin-key': sessionStorage.getItem('admin_token') || '' },
      })
      if (res.ok) return res.json()
    } catch { /* fallback */ }
  }
  return storage.getBookings()
}

export async function updateBookingStatus(id: string, status: BookingStatus): Promise<void> {
  if (useBackend) {
    try {
      await fetch(`${BASE}/bookings/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': sessionStorage.getItem('admin_token') || '',
        },
        body: JSON.stringify({ status }),
      })
      return
    } catch { /* fallback */ }
  }
  storage.updateBookingStatus(id, status)
}

export async function deleteBooking(id: string): Promise<void> {
  if (useBackend) {
    try {
      await fetch(`${BASE}/bookings/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-key': sessionStorage.getItem('admin_token') || '' },
      })
      return
    } catch { /* fallback */ }
  }
  storage.deleteBooking(id)
}

// ─── Blocked slots ────────────────────────────────────────────────────────────

export async function getBlockedSlots(): Promise<BlockedSlot[]> {
  return storage.getBlockedSlots()
}

export async function blockSlot(slot: Omit<BlockedSlot, 'id'>): Promise<BlockedSlot> {
  return storage.blockSlot(slot)
}

export async function unblockSlot(id: string): Promise<void> {
  storage.unblockSlot(id)
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export async function adminLogin(password: string): Promise<boolean> {
  if (useBackend) {
    try {
      const res = await fetch(`${BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (res.ok) {
        const { token } = await res.json()
        sessionStorage.setItem('admin_token', token)
        return true
      }
      return false
    } catch { /* fallback */ }
  }
  // Fallback: contraseña local hardcoded para MVP
  const ok = password === 'marcos2024'
  if (ok) sessionStorage.setItem('admin_token', 'local')
  return ok
}

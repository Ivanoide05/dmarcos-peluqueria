export interface Service {
  id: string
  name: string
  tagline: string
  description: string
  price: number
  duration: number // minutes
  featured?: boolean
}

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled'

export interface Booking {
  id: string
  service: Service
  date: string // YYYY-MM-DD
  time: string // HH:MM
  clientName: string
  clientPhone: string
  clientEmail: string
  dogName: string
  dogBreed: string
  notes?: string
  status: BookingStatus
  createdAt: string
}

export interface BookingFormData {
  clientName: string
  clientPhone: string
  clientEmail: string
  dogName: string
  dogBreed: string
  notes: string
}

export interface BlockedSlot {
  id: string
  date: string
  time: string
  reason?: string
}

export type WizardStep = 1 | 2 | 3 | 4 | 5

import type { BookingStatus } from '../../lib/types'

const CONFIG: Record<BookingStatus, { label: string; bg: string; text: string }> = {
  pending:   { label: 'Pendiente',  bg: 'bg-amber-50',   text: 'text-amber-700' },
  confirmed: { label: 'Confirmada', bg: 'bg-blue-50',    text: 'text-blue-700' },
  completed: { label: 'Completada', bg: 'bg-green-50',   text: 'text-green-700' },
  cancelled: { label: 'Cancelada',  bg: 'bg-red-50',     text: 'text-red-600' },
}

interface Props {
  status: BookingStatus
  size?: 'sm' | 'md'
}

export default function StatusBadge({ status, size = 'md' }: Props) {
  const { label, bg, text } = CONFIG[status]
  const padding = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'
  return (
    <span className={`inline-flex items-center rounded-full font-semibold uppercase tracking-wide ${bg} ${text} ${padding}`}>
      {label}
    </span>
  )
}

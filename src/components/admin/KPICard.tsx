interface Props {
  label: string
  value: string | number
  sub?: string
  accent?: boolean
}

export default function KPICard({ label, value, sub, accent }: Props) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#F0EBE3]">
      <p className="text-xs uppercase tracking-widest text-[#9A9A9A] font-medium mb-2">{label}</p>
      <p className={`text-3xl font-serif font-bold mb-1 ${accent ? 'text-[#8B6F47]' : 'text-[#1A1A1A]'}`}>
        {value}
      </p>
      {sub && <p className="text-xs text-[#9A9A9A]">{sub}</p>}
    </div>
  )
}

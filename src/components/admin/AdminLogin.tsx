import { useState } from 'react'
import { motion } from 'framer-motion'
import { Loader2, Lock } from 'lucide-react'
import { adminLogin } from '../../lib/api'

interface Props {
  onLogin: () => void
}

export default function AdminLogin({ onLogin }: Props) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const ok = await adminLogin(password)
    setLoading(false)
    if (ok) {
      onLogin()
    } else {
      setError('Contraseña incorrecta')
    }
  }

  return (
    <div className="min-h-screen bg-[#1A1A1A] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-[#8B6F47]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Lock size={20} className="text-[#8B6F47]" />
          </div>
          <h1 className="font-serif text-2xl font-medium text-white mb-1">Panel Admin</h1>
          <p className="text-sm text-[#9A9A9A]">D'Marcos Peluquería Canina</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-[#242424] rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-xs text-[#9A9A9A] mb-2 uppercase tracking-wide font-medium">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#333] rounded-xl text-white text-sm focus:outline-none focus:border-[#8B6F47] transition"
              placeholder="••••••••"
              required
            />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading || !password}
            className="w-full py-3 bg-[#8B6F47] text-white rounded-xl text-sm font-medium hover:bg-[#7A5F3A] transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? <><Loader2 size={16} className="animate-spin" /> Entrando...</> : 'Entrar'}
          </button>
        </form>
      </motion.div>
    </div>
  )
}

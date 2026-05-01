import { useState, useEffect } from 'react'
import AdminLogin from '../components/admin/AdminLogin'
import AdminLayout from '../components/admin/AdminLayout'
import { initSampleBookings } from '../lib/storage'

export default function Admin() {
  const [authed, setAuthed] = useState(false)

  useEffect(() => {
    initSampleBookings()
    const token = sessionStorage.getItem('admin_token')
    if (token) setAuthed(true)
  }, [])

  const handleLogout = () => {
    sessionStorage.removeItem('admin_token')
    setAuthed(false)
  }

  if (!authed) {
    return <AdminLogin onLogin={() => setAuthed(true)} />
  }

  return <AdminLayout onLogout={handleLogout} />
}

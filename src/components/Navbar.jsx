import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaMoon, FaSun } from 'react-icons/fa'

export default function Navbar() {
  const [theme, setTheme] = useState('light')
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const saved = localStorage.getItem('theme')
    const prefersDark = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    const initial = saved || (prefersDark ? 'dark' : 'light')
    setTheme(initial)
    document.documentElement.setAttribute('data-theme', initial)

    const updateUser = () => {
      const u = localStorage.getItem('user')
      setUser(u ? JSON.parse(u) : null)
    }
    updateUser()
    window.addEventListener('storage', updateUser)
    window.addEventListener('auth', updateUser)
    return () => {
      window.removeEventListener('storage', updateUser)
      window.removeEventListener('auth', updateUser)
    }
  }, [])

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem('theme', next)
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    window.dispatchEvent(new Event('auth'))
    navigate('/login')
  }

  return (
    <nav className="navbar px-6 py-4">
      <div className="flex-1">
        <Link to="/" className="flex items-center gap-3 btn btn-ghost normal-case text-xl">
          {/* inline gradient logo */}
          <svg width="36" height="36" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <defs>
              <linearGradient id="logoGrad" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#064e3b" />
                <stop offset="100%" stopColor="#0ea5ff" />
              </linearGradient>
            </defs>
            <rect rx="12" width="64" height="64" fill="url(#logoGrad)" />
            <path d="M18 38c6-8 20-8 26 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.95"/>
          </svg>

          <span className="font-bold bg-gradient-to-r from-emerald-600 to-sky-500 bg-clip-text text-transparent">
            VibeDelivery
          </span>
        </Link>
      </div>

      <div className="flex-none gap-2">
        <div className="hidden md:flex gap-2">
          <Link to="/" className="btn btn-ghost">Home</Link>
          <Link to="/menu" className="btn btn-ghost">Menu</Link>
          <Link to="/about" className="btn btn-ghost">About</Link>
        </div>

        <Link to="/create" className="btn btn-neutral">Create Parcel</Link>

        {user ? (
          <>
            <div className="px-3">{user.name || user.email}</div>
            <button onClick={logout} className="btn btn-outline">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline">Log In</Link>
            <Link to="/register" className="btn btn-primary">Register</Link>
          </>
        )}

        <button aria-label="Toggle theme" onClick={toggleTheme} className="btn btn-ghost btn-square ml-2">
          {theme === 'light' ? <FaMoon /> : <FaSun />}
        </button>
      </div>
    </nav>
  )
}

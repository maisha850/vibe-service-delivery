import React, { useState } from 'react'
import api from '../lib/api'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await api.post('/api/auth/register', { name, email, password })
      if (res.data?.token) {
        localStorage.setItem('token', res.data.token)
        localStorage.setItem('user', JSON.stringify(res.data.user || {}))
        window.dispatchEvent(new Event('auth')) // <-- notify listeners
        navigate('/')
      } else {
        navigate('/login')
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Registration failed')
    }
  }

  return (
    <div className="max-w-md mx-auto mt-12 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">Register</h2>
      <form onSubmit={submit} className="flex flex-col gap-3">
        <input required value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="input input-bordered" />
        <input required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="input input-bordered" />
        <input required value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="input input-bordered" />
        {error && <div className="text-sm text-red-500">{error}</div>}
        <button className="btn btn-primary mt-2">Create account</button>
      </form>
    </div>
  )
}

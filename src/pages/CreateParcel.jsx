import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../lib/api'

export default function CreateParcel() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [toName, setToName] = useState('')
  const [toAddress, setToAddress] = useState('')
  const [weight, setWeight] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [pricing, setPricing] = useState(null)
  const [parcelId, setParcelId] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const u = localStorage.getItem('user')
    if (!token) {
      navigate('/login')
      return
    }
    setUser(u ? JSON.parse(u) : null)
  }, [navigate])

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setPricing(null)
    if (!toName || !toAddress || !weight) {
      setError('Please fill required fields')
      return
    }
    try {
      const token = localStorage.getItem('token')
      const res = await api.post('/api/parcels', {
        toName, toAddress, weight, notes
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      // response includes pricing proposals
      if (res.data?.pricing) {
        setPricing(res.data.pricing)
        setParcelId(res.data.id)
        setSuccess('Parcel created. Choose a pricing option below.')
      } else {
        setSuccess('Parcel created')
      }
      // clear form but keep pricing visible
      setToName(''); setToAddress(''); setWeight(''); setNotes('')
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Submission failed')
    }
  }

  // confirm chosen strategy
  const confirmChoice = async (key) => {
    setError(''); setSuccess('')
    try {
      const token = localStorage.getItem('token')
      const res = await api.post(`/api/parcels/${parcelId}/choose`, { choice: key }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setSuccess('Pricing confirmed: ' + (res.data.chosen?.label || key))
      // optionally update local UI to reflect chosen
      setPricing(prev => ({ ...prev, chosen: res.data.chosen }))
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Could not confirm choice')
    }
  }

  return (
    <div className="max-w-xl mx-auto mt-12 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">Create Parcel</h2>
      {user && <div className="text-sm mb-3">Logged in as <strong>{user.name || user.email}</strong></div>}

      <form onSubmit={submit} className="flex flex-col gap-3">
        <input value={toName} onChange={e=>setToName(e.target.value)} placeholder="Recipient name" className="input input-bordered" />
        <input value={toAddress} onChange={e=>setToAddress(e.target.value)} placeholder="Recipient address" className="input input-bordered" />
        <input value={weight} onChange={e=>setWeight(e.target.value)} placeholder="Weight (kg)" className="input input-bordered" />
        <textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Notes (optional)" className="textarea textarea-bordered" />
        {error && <div className="text-sm text-red-500">{error}</div>}
        {success && <div className="text-sm text-green-600">{success}</div>}
        <div className="flex gap-3">
          <button type="submit" className="btn btn-primary">Create Parcel</button>
          <button type="button" onClick={() => navigate('/')} className="btn btn-ghost">Cancel</button>
        </div>
      </form>

      {/* Pricing proposals */}
      {pricing && (
        <div className="mt-6">
          <h3 className="text-lg font-medium">Tentative price: ${pricing.tentative.toFixed(2)}</h3>
          <div className="mt-3 grid gap-3">
            {pricing.strategies.map(s => (
              <div key={s.key} className="p-4 rounded-lg border flex items-center justify-between">
                <div>
                  <div className="font-medium">{s.label} — ${s.price.toFixed(2)}</div>
                  <div className="text-sm text-muted">{s.eta} • {s.desc}</div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <button disabled={pricing.chosen?.key === s.key} onClick={() => confirmChoice(s.key)} className="btn btn-sm btn-primary">
                    {pricing.chosen?.key === s.key ? 'Chosen' : 'Choose'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

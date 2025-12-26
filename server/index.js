const express = require('express')
const cors = require('cors')
const { MongoClient, ObjectId } = require('mongodb')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
require('dotenv').config()

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 5000
const MONGODB_URI = process.env.MONGODB_URI
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret'

let dbClient, usersCol, parcelsCol

async function start() {
  if (MONGODB_URI) {
    try {
      dbClient = new MongoClient(MONGODB_URI)
      await dbClient.connect()
      const db = dbClient.db('vibe')
      usersCol = db.collection('users')
      parcelsCol = db.collection('parcels')
      await usersCol.createIndex({ email: 1 }, { unique: true })
      await parcelsCol.createIndex({ userId: 1 })
      console.log('Connected to MongoDB')
    } catch (err) {
      console.error('MongoDB connection error', err)
      usersCol = null
      parcelsCol = null
    }
  } else {
    console.warn('MONGODB_URI not set; auth endpoints will fail without DB')
  }

  app.get('/api/hello', (req, res) => res.json({ message: 'Hello from Vibe backend' }))

  app.post('/api/auth/register', async (req, res) => {
    if (!usersCol) return res.status(503).json({ message: 'Database not connected' })
    try {
      const { name, email, password } = req.body || {}
      if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' })
      const emailNormalized = String(email).trim().toLowerCase()
      if (!/^\S+@\S+\.\S+$/.test(emailNormalized)) return res.status(400).json({ message: 'Invalid email' })
      const hash = await bcrypt.hash(password, 10)
      const doc = { name: String(name).trim(), email: emailNormalized, password: hash, createdAt: new Date() }
      const r = await usersCol.insertOne(doc)
      const id = r.insertedId.toString()
      const token = jwt.sign({ id, email: emailNormalized }, JWT_SECRET, { expiresIn: '7d' })
      return res.json({ token, user: { id, name: doc.name, email: emailNormalized } })
    } catch (err) {
      if (err.code === 11000) return res.status(400).json({ message: 'Email already registered' })
      console.error(err)
      return res.status(500).json({ message: 'Server error' })
    }
  })

  app.post('/api/auth/login', async (req, res) => {
    if (!usersCol) return res.status(503).json({ message: 'Database not connected' })
    try {
      const { email, password } = req.body || {}
      if (!email || !password) return res.status(400).json({ message: 'Missing fields' })
      const emailNormalized = String(email).trim().toLowerCase()
      const user = await usersCol.findOne({ email: emailNormalized })
      if (!user) return res.status(400).json({ message: 'Invalid credentials' })
      const match = await bcrypt.compare(password, user.password)
      if (!match) return res.status(400).json({ message: 'Invalid credentials' })
      const token = jwt.sign({ id: user._id.toString(), email: emailNormalized }, JWT_SECRET, { expiresIn: '7d' })
      return res.json({ token, user: { id: user._id.toString(), name: user.name, email: emailNormalized } })
    } catch (err) {
      console.error(err)
      return res.status(500).json({ message: 'Server error' })
    }
  })

  // Protected create parcel endpoint - now returns tentative price and options
  app.post('/api/parcels', async (req, res) => {
    if (!parcelsCol) return res.status(503).json({ message: 'Database not connected' })
    try {
      const auth = req.headers.authorization || ''
      const token = auth.startsWith('Bearer ') ? auth.slice(7) : null
      if (!token) return res.status(401).json({ message: 'Unauthorized' })
      let payload
      try {
        payload = jwt.verify(token, JWT_SECRET)
      } catch (err) {
        return res.status(401).json({ message: 'Invalid token' })
      }
      const { toName, toAddress, weight, notes } = req.body || {}
      if (!toName || !toAddress || !weight) return res.status(400).json({ message: 'Missing parcel fields' })

      // Simple price calculation
      const w = parseFloat(String(weight).replace(/[^\d.]/g, '')) || 0
      const base = 5.0
      const perKg = 2.0
      const distanceFactor = 1.0 // placeholder - could be calculated from addresses
      const tentative = +(base + perKg * w) * distanceFactor

      // Pricing strategy proposals
      const strategies = [
        { key: 'economy', label: 'Economy', price: +(tentative * 0.9).toFixed(2), eta: '3-5 days', desc: 'Lowest cost, longer delivery window.' },
        { key: 'standard', label: 'Standard', price: +tentative.toFixed(2), eta: '1-3 days', desc: 'Balanced price and speed.' },
        { key: 'express', label: 'Express', price: +(tentative * 1.5).toFixed(2), eta: 'Same day / next day', desc: 'Faster delivery at a premium.' }
      ]

      const parcel = {
        userId: payload.id,
        toName: String(toName).trim(),
        toAddress: String(toAddress).trim(),
        weight: String(weight).trim(),
        notes: notes ? String(notes).trim() : '',
        status: 'created',
        pricing: { tentative: +tentative.toFixed(2), strategies },
        createdAt: new Date()
      }
      const r = await parcelsCol.insertOne(parcel)
      return res.json({ ok: true, id: r.insertedId.toString(), pricing: parcel.pricing })
    } catch (err) {
      console.error(err)
      return res.status(500).json({ message: 'Server error' })
    }
  })

  // Confirm chosen pricing option for a parcel
  app.post('/api/parcels/:id/choose', async (req, res) => {
    if (!parcelsCol) return res.status(503).json({ message: 'Database not connected' })
    try {
      const auth = req.headers.authorization || ''
      const token = auth.startsWith('Bearer ') ? auth.slice(7) : null
      if (!token) return res.status(401).json({ message: 'Unauthorized' })
      let payload
      try {
        payload = jwt.verify(token, JWT_SECRET)
      } catch (err) {
        return res.status(401).json({ message: 'Invalid token' })
      }
      const { id } = req.params
      const { choice } = req.body || {}
      if (!choice) return res.status(400).json({ message: 'Missing choice' })

      const parcel = await parcelsCol.findOne({ _id: new ObjectId(id) })
      if (!parcel) return res.status(404).json({ message: 'Parcel not found' })
      if (parcel.userId !== payload.id) return res.status(403).json({ message: 'Forbidden' })

      const strategy = (parcel.pricing?.strategies || []).find(s => s.key === choice)
      if (!strategy) return res.status(400).json({ message: 'Invalid strategy' })

      await parcelsCol.updateOne(
        { _id: new ObjectId(id) },
        { $set: { 'pricing.chosen': strategy, status: 'pricing_confirmed', pricingConfirmedAt: new Date() } }
      )

      return res.json({ ok: true, chosen: strategy })
    } catch (err) {
      console.error(err)
      return res.status(500).json({ message: 'Server error' })
    }
  })

  app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
}

start()

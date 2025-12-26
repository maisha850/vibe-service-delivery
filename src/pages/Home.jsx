import React, { useEffect, useState } from 'react'
import { FaTruck, FaBolt, FaShieldAlt, FaHeart } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const slides = [
  { id: 1, title: 'Fast & Friendly Delivery', image: 'https://images.unsplash.com/photo-1506368249639-73a05d6f6488?auto=format&fit=crop&w=1400&q=60' },
  { id: 2, title: 'Fresh Picks Daily', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1400&q=60' },
  { id: 3, title: 'Trusted by Many', image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1400&q=60' }
]

export default function Home() {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), 4000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="flex flex-col items-center gap-10 mt-6 px-4">
      {/* New Banner slider (3-image, fade+scale animation, decorative image only on active slide) */}
      <section className="w-full max-w-5xl relative rounded-lg overflow-hidden shadow-2xl">
        <div className="relative h-64 md:h-96">
          {slides.map((s, i) => (
            <div
              key={s.id}
              className={`absolute inset-0 transition-all duration-700 ${i === idx ? 'opacity-100 scale-100 z-20' : 'opacity-0 scale-95 z-10'}`}
              aria-hidden={i !== idx}
            >
              <img src={s.image} alt={s.title} className="w-full h-full object-cover" />

              {/* decorative animated image shown only on active slide */}
              <img
                src="https://images.unsplash.com/photo-1526178613971-0b2f3a7a7c26?auto=format&fit=crop&w=400&q=60"
                alt=""
                aria-hidden="true"
                className={`absolute right-6 top-6 w-28 h-28 md:w-36 md:h-36 rounded-lg shadow-xl border-2 border-white/20 object-cover animate-floaty transition-opacity duration-500 ${i === idx ? 'opacity-95' : 'opacity-0 pointer-events-none'}`}
                loading="lazy"
              />

              {/* caption */}
              <div className="absolute inset-0 flex items-end p-6">
                <div className="text-white">
                  <h3 className="text-2xl md:text-4xl font-bold animate-fadeInUp">{s.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* controls */}
        <button onClick={() => setIdx((idx - 1 + slides.length) % slides.length)} className="absolute left-3 top-1/2 -translate-y-1/2 btn btn-sm btn-circle bg-white/30">‹</button>
        <button onClick={() => setIdx((idx + 1) % slides.length)} className="absolute right-3 top-1/2 -translate-y-1/2 btn btn-sm btn-circle bg-white/30">›</button>

        {/* dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} className={`w-3 h-3 rounded-full ${i === idx ? 'bg-white' : 'bg-white/40'}`} />
          ))}
        </div>
      </section>

      {/* Hero - updated gradient: dark green → blue */}
      <section className="w-full max-w-4xl">
        <div className="rounded-xl overflow-hidden transform hover:scale-[1.01] transition-all shadow-2xl">
          <div className="px-8 py-14  text-white">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight animate-fadeInUp">
              Hello Vibe Service
            </h1>
            <p className="mt-3 text-lg md:text-xl opacity-90 animate-fadeInUp" style={{ animationDelay: '120ms' }}>
              Fast vibes, delivered with care and speed.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <FaTruck className="text-3xl animate-floaty" />
              <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-sm font-medium">Vite • React • Tailwind • daisyUI</span>
            </div>

            <div className="mt-8 flex gap-3">
              <Link
                to="/menu"
                className="text-white px-5 py-2 rounded-lg shadow-lg inline-flex items-center justify-center"
                style={{ background: 'linear-gradient(90deg,#064e3b,#0ea5ff)' }}
              >
                Order Now
              </Link>

              <Link
                to="/about"
                className="px-5 py-2 rounded-lg inline-flex items-center justify-center border border-white/30 text-white"
                style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))' }}
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="w-full max-w-4xl px-4">
        <h2 className="text-2xl font-semibold mb-6">Why choose us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow animate-fadeInUp"
               style={{ background: 'linear-gradient(135deg,#ecfdf5 0%, #f0f9ff 100%)' }}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-md bg-emerald-100 text-emerald-600">
                <FaBolt />
              </div>
              <div>
                <div className="font-medium">Lightning Fast</div>
                <div className="text-sm text-muted">Deliveries in record time.</div>
              </div>
            </div>
            <p className="mt-4 text-sm">Optimized routes and dedicated drivers ensure speed without compromising quality.</p>
          </div>

          <div className="p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow animate-fadeInUp" style={{ animationDelay: '80ms', background: 'linear-gradient(135deg,#fff1f2 0%, #ecfeff 100%)' }}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-md bg-rose-100 text-rose-600">
                <FaShieldAlt />
              </div>
              <div>
                <div className="font-medium">Trusted & Secure</div>
                <div className="text-sm text-muted">Reliable service partners.</div>
              </div>
            </div>
            <p className="mt-4 text-sm">We vet partners and protect deliveries so you can trust every order.</p>
          </div>

          <div className="p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow animate-fadeInUp" style={{ animationDelay: '160ms', background: 'linear-gradient(135deg,#f0fdf4 0%, #f0f9ff 100%)' }}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-md bg-emerald-100 text-emerald-600">
                <FaHeart />
              </div>
              <div>
                <div className="font-medium">Customer Loved</div>
                <div className="text-sm text-muted">High satisfaction ratings.</div>
              </div>
            </div>
            <p className="mt-4 text-sm">Personalized touches and great support make the difference for our clients.</p>
          </div>
        </div>
      </section>

      {/* Testimonials (animated, new bg) */}
      <section className="w-full max-w-4xl px-4">
        <h2 className="text-2xl font-semibold mb-4">What clients say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg border shadow-sm animate-fadeInUp hover:scale-105 transition-transform duration-300"
               style={{ background: 'linear-gradient(135deg,#f8fdfb 0%, #eef6ff 100%)' , animationDelay: '0ms' }}>
            <div className="flex items-center gap-3">
              <img src="https://i.pravatar.cc/100?img=32" alt="Aisha Khan" className="w-12 h-12 rounded-full object-cover" />
              <div>
                <div className="font-medium">Aisha Khan</div>
                <div className="text-sm text-muted">MoodCo</div>
              </div>
            </div>
            <p className="mt-3 text-sm">Vibe Delivery made our launch day effortless.</p>
          </div>

          <div className="p-4 rounded-lg border shadow-sm animate-fadeInUp hover:scale-105 transition-transform duration-300"
               style={{ background: 'linear-gradient(135deg,#f7fbff 0%, #f6fff9 100%)' , animationDelay: '80ms' }}>
            <div className="flex items-center gap-3">
              <img src="https://i.pravatar.cc/100?img=12" alt="Liam Smith" className="w-12 h-12 rounded-full object-cover" />
              <div>
                <div className="font-medium">Liam Smith</div>
                <div className="text-sm text-muted">GrooveCorp</div>
              </div>
            </div>
            <p className="mt-3 text-sm">Fast, reliable and super friendly.</p>
          </div>

          <div className="p-4 rounded-lg border shadow-sm animate-fadeInUp hover:scale-105 transition-transform duration-300"
               style={{ background: 'linear-gradient(135deg,#f3fff7 0%, #eef8ff 100%)' , animationDelay: '160ms' }}>
            <div className="flex items-center gap-3">
              <img src="https://i.pravatar.cc/100?img=44" alt="Maya Lee" className="w-12 h-12 rounded-full object-cover" />
              <div>
                <div className="font-medium">Maya Lee</div>
                <div className="text-sm text-muted">BeatLabs</div>
              </div>
            </div>
            <p className="mt-3 text-sm">Our go-to for curated vibes.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full mt-12 border-t py-8">
        <div className="max-w-4xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm">&copy; {new Date().getFullYear()} VibeDelivery — All rights reserved</div>
          <div className="flex items-center gap-3">
            <a className="text-sm hover:underline" href="/terms">Terms</a>
            <a className="text-sm hover:underline" href="/privacy">Privacy</a>
            <a className="btn btn-ghost btn-sm" href="https://twitter.com" aria-label="twitter">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

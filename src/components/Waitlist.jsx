import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const GOOGLE_FORM_URL = '#' // Replace with actual form URL

export default function Waitlist() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const ref = useRef()

  useEffect(() => {
    const els = ref.current?.querySelectorAll('[data-reveal]')
    if (!els) return
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.includes('@')) { setError('Enter a valid email'); return }
    setError('')
    setLoading(true)
    // Simulate API call
    await new Promise(r => setTimeout(r, 1000))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <section id="waitlist" ref={ref} className="py-28 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-ink via-iris to-violet" />
      <div className="absolute inset-0 grid-bg opacity-10" />
      <div className="orb w-96 h-96 bg-violet/40 -top-20 -left-20" />
      <div className="orb w-80 h-80 bg-amber/20 -bottom-20 -right-20" />

      <div className="relative max-w-2xl mx-auto text-center" data-reveal>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
        >
          <span className="font-mono-custom text-xs text-amber/80 tracking-widest uppercase mb-4 block">
            Early Access
          </span>

          <h2 className="font-display font-800 text-4xl lg:text-5xl text-white mb-4 tracking-tight leading-tight">
            Be first when we launch
          </h2>

          <p className="text-white/60 text-lg mb-10 leading-relaxed">
            Limited spots. Join the waitlist and get early access + a free profile review session.
          </p>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="glass rounded-2xl p-8 border border-white/20"
              >
                <div className="w-16 h-16 rounded-full bg-mint/20 flex items-center justify-center mx-auto mb-4">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M8 16L13 21L24 10" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="font-display font-700 text-xl text-white mb-2">You're on the list 🎉</h3>
                <p className="text-white/60 text-sm">We'll reach out to <span className="text-white font-medium">{email}</span> when access opens.</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <div className="flex-1 relative">
                  <input
                    type="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setError('') }}
                    placeholder="your@email.com"
                    className="w-full h-14 px-5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 font-body text-sm focus:outline-none focus:border-iris focus:bg-white/15 transition-all"
                    required
                  />
                  {error && <p className="text-coral text-xs mt-1 text-left">{error}</p>}
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="h-14 px-8 rounded-xl font-display font-700 text-sm whitespace-nowrap transition-all duration-200 flex items-center gap-2 justify-center disabled:opacity-70"
                  style={{ background: '#F59E0B', color: '#1E1B4B' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#D97706'}
                  onMouseLeave={e => e.currentTarget.style.background = '#F59E0B'}
                >
                  {loading ? (
                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" strokeDasharray="28" strokeDashoffset="10"/>
                    </svg>
                  ) : (
                    <>
                      Join waitlist
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M3 7H11M11 7L8 4M11 7L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {!submitted && (
            <p className="text-white/40 text-xs mt-4">
              No spam. Unsubscribe anytime. Early users get free onboarding.
            </p>
          )}

          {/* Social proof */}
          <div className="mt-12 pt-10 border-t border-white/10 flex flex-wrap gap-6 justify-center">
            {[
              ['MS · PhD · MBA', 'All degree types'],
              ['ChatGPT + Claude', 'Two AI clients'],
              ['WhatsApp · Telegram', 'Alert channels'],
            ].map(([top, bot]) => (
              <div key={top} className="text-center">
                <p className="font-display font-700 text-white text-sm">{top}</p>
                <p className="text-white/40 text-xs mt-0.5">{bot}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

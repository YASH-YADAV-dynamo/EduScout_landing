import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass border-b border-white/60 py-3' : 'py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-iris flex items-center justify-center shadow-sm">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 2L13 5V11L8 14L3 11V5L8 2Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M8 6L10 7.5V10.5L8 12L6 10.5V7.5L8 6Z" fill="white" />
            </svg>
          </div>
          <span className="font-display font-700 text-ink tracking-tight">
            Study Abroad<span className="text-gradient"> Agent</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {[['How it works', '#how'], ['Features', '#features'], ['Why us', '#why']].map(([label, href]) => (
            <a key={label} href={href}
              className="text-sm font-medium text-ink-soft hover:text-iris transition-colors duration-200">
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a href="#waitlist"
            className="btn-primary px-5 py-2.5 text-sm hidden sm:flex items-center gap-2">
            Get Early Access
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7H11M11 7L8 4M11 7L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <button
            onClick={() => setMenuOpen(v => !v)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-mist transition-colors"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1.5">
              {[0, 1, 2].map(i => (
                <span key={i} className={`block h-0.5 bg-ink rounded transition-all duration-200 ${
                  i === 1 ? 'w-4' : 'w-5'
                }`} />
              ))}
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/60"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {[['How it works', '#how'], ['Features', '#features'], ['Why us', '#why']].map(([label, href]) => (
                <a key={label} href={href} onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-ink-soft hover:text-iris transition-colors">
                  {label}
                </a>
              ))}
              <a href="#waitlist" onClick={() => setMenuOpen(false)}
                className="btn-primary px-5 py-2.5 text-sm text-center">
                Get Early Access
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

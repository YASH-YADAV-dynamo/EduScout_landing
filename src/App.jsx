import { useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Waitlist from './components/Waitlist'

const platforms = ['ChatGPT', 'Claude', 'WhatsApp', 'Telegram', 'Google OAuth', 'SQLite', 'FastAPI', 'MCP Protocol']

function Marquee() {
  return (
    <div className="py-12 border-y border-iris/10 overflow-hidden">
      <div className="relative flex">
        <div className="marquee-track">
          {[...platforms, ...platforms].map((p, i) => (
            <div key={i} className="flex items-center gap-3 px-2 flex-shrink-0">
              <div className="w-1.5 h-1.5 rounded-full bg-iris/40" />
              <span className="font-display font-700 text-sm text-ink-soft whitespace-nowrap">{p}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function WhySection() {
  const reasons = [
    {
      vs: 'vs. Consultants',
      title: 'Always on, costs nothing extra',
      desc: 'Ask at midnight. Profile validated before search. No scheduling, no waiting.',
      icon: '🕐',
    },
    {
      vs: 'vs. Plain ChatGPT',
      title: 'Profile that survives chat resets',
      desc: 'Your GPA, GRE, research history — not typed again every session.',
      icon: '💾',
    },
    {
      vs: 'vs. Spreadsheets',
      title: 'Agent understands admissions context',
      desc: 'Not just dates in a list. It knows why a deadline matters and what to do next.',
      icon: '🧩',
    },
  ]

  return (
    <section id="why" className="py-28 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <span className="section-label mb-4">Why SAA</span>
        <h2 className="font-display font-800 text-4xl text-ink mt-4 tracking-tight">
          Purpose-built for the way<br />
          <span className="text-gradient">students actually apply</span>
        </h2>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        {reasons.map((r, i) => (
          <div key={r.vs} className="glass-card rounded-2xl p-6 card-hover">
            <div className="text-2xl mb-4">{r.icon}</div>
            <span className="font-mono-custom text-[10px] text-slate tracking-widest uppercase mb-3 block">{r.vs}</span>
            <h3 className="font-display font-700 text-lg text-ink mb-2 leading-snug">{r.title}</h3>
            <p className="text-sm text-ink-soft leading-relaxed">{r.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-iris/10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-iris flex items-center justify-center">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M6.5 1.5L11 4V9L6.5 11.5L2 9V4L6.5 1.5Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
              <circle cx="6.5" cy="6.5" r="1.5" fill="white"/>
            </svg>
          </div>
          <span className="font-display font-700 text-sm text-ink">Study Abroad Agent</span>
        </div>
        <p className="font-mono-custom text-xs text-slate">Built for students. Always in your AI.</p>
        <a href="#waitlist"
          className="font-mono-custom text-xs text-iris hover:text-violet transition-colors">
          Get early access →
        </a>
      </div>
    </footer>
  )
}

export default function App() {
  // Scroll reveal for data-reveal elements
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-pearl">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <HowItWorks />
        <WhySection />
        <Waitlist />
      </main>
      <Footer />
    </div>
  )
}

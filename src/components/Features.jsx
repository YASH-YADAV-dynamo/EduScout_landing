import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const features = [
  {
    icon: '🧠',
    title: 'Lives in your AI',
    desc: 'Connect once to ChatGPT or Claude. Your full study-abroad profile is always there — no switching tabs.',
    accent: '#5046E5',
    bg: '#F5F3FF',
    size: 'col-span-2',
    extra: (
      <div className="mt-4 flex gap-2">
        {['ChatGPT', 'Claude'].map(p => (
          <div key={p} className="glass-card rounded-xl px-3 py-2 flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-iris/20 flex items-center justify-center text-[10px]">✦</div>
            <span className="text-xs font-medium text-ink">{p}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: '📋',
    title: 'Deep profile',
    desc: '7-stage intake. GPA, GRE, research papers, work, finances — scored and remembered.',
    accent: '#7C3AED',
    bg: '#F5F0FF',
    size: 'col-span-1',
  },
  {
    icon: '🎯',
    title: 'Reach / Target / Safety',
    desc: 'Deterministic match scores with QS rank, tuition traffic-lights, and risk notes — not just a list.',
    accent: '#F43F5E',
    bg: '#FFF5F5',
    size: 'col-span-1',
    extra: (
      <div className="mt-4 flex flex-col gap-2">
        {[['MIT', '74%', '#F43F5E'], ['Georgia Tech', '91%', '#5046E5'], ['ASU', '97%', '#10B981']].map(([u, s, c]) => (
          <div key={u} className="flex items-center justify-between">
            <span className="text-xs text-slate">{u}</span>
            <div className="flex items-center gap-2">
              <div className="w-20 score-bar">
                <motion.div className="score-fill" style={{ background: c }}
                  initial={{ width: 0 }} whileInView={{ width: s }}
                  transition={{ duration: 1, ease: [0.22,1,0.36,1] }} viewport={{ once: true }} />
              </div>
              <span className="text-xs font-mono-custom font-medium" style={{ color: c }}>{s}</span>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: '⚡',
    title: 'Auto alerts',
    desc: 'Deadline approaching? Hourly checks push alerts to WhatsApp or Telegram before you forget.',
    accent: '#F59E0B',
    bg: '#FFFBEB',
    size: 'col-span-1',
    extra: (
      <div className="mt-4 glass-card rounded-xl p-3 flex items-start gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-amber/20 flex items-center justify-center text-sm flex-shrink-0">💬</div>
        <div>
          <p className="text-[11px] font-display font-700 text-ink mb-0.5">SAA · WhatsApp</p>
          <p className="text-[11px] text-slate leading-tight">CMU deadline in 2 days. SOP not submitted yet. Tap to review →</p>
        </div>
      </div>
    ),
  },
  {
    icon: '📄',
    title: 'Resume · SOP · LOR',
    desc: 'Agent drafts and stores versioned documents — all from the same profile you built once.',
    accent: '#10B981',
    bg: '#ECFDF5',
    size: 'col-span-2',
    extra: (
      <div className="mt-4 flex gap-3">
        {['Resume', 'SOP outline', 'LOR guide'].map((d, i) => (
          <div key={d} className="glass-card rounded-xl px-3 py-2 flex items-center gap-1.5 flex-1">
            <div className="w-1.5 h-1.5 rounded-full bg-mint" />
            <span className="text-xs font-medium text-ink">{d}</span>
          </div>
        ))}
      </div>
    ),
  },
]

export default function Features() {
  const ref = useRef()

  useEffect(() => {
    const els = ref.current?.querySelectorAll('[data-reveal]')
    if (!els) return
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.15 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="features" ref={ref} className="py-28 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16" data-reveal>
        <span className="section-label mb-4">Features</span>
        <h2 className="font-display font-800 text-4xl text-ink mt-4 tracking-tight">
          Consultant-grade workflow,<br />
          <span className="text-gradient">zero consultant friction</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4" data-reveal>
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            whileHover={{ y: -5, scale: 1.01 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`glass-card rounded-2xl p-6 cursor-default ${
              f.size === 'col-span-2' ? 'md:col-span-2' : ''
            }`}
            style={{ borderTop: `3px solid ${f.accent}` }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4"
              style={{ background: f.bg }}>
              {f.icon}
            </div>
            <h3 className="font-display font-700 text-lg text-ink mb-2">{f.title}</h3>
            <p className="text-sm text-ink-soft leading-relaxed">{f.desc}</p>
            {f.extra}
          </motion.div>
        ))}
      </div>
    </section>
  )
}

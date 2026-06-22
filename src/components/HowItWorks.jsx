import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const steps = [
  {
    num: '01',
    label: 'Connect',
    title: 'Add SAA to ChatGPT or Claude',
    desc: 'One-time setup. Optional Google sign-in gives you a permanent SAA-XXXXXX identity across sessions.',
    color: '#5046E5',
    bg: '#EDE9FF',
    visual: (
      <div className="flex flex-col gap-2">
        {['ChatGPT', 'Claude'].map((p, i) => (
          <div key={p} className="glass-card rounded-xl px-3 py-2.5 flex items-center gap-3">
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-iris/10 text-iris'}`}>
              {p[0]}
            </div>
            <span className="text-xs font-medium text-ink flex-1">{p} App</span>
            <span className="text-[10px] font-medium text-mint bg-mint-light px-2 py-0.5 rounded-full">Active</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    num: '02',
    label: 'Profile',
    title: 'Complete your 7-stage profile',
    desc: 'Academics, exams, research, work, finances, preferences. The interactive wizard takes ~10 minutes.',
    color: '#7C3AED',
    bg: '#F5F0FF',
    visual: (
      <div className="space-y-2">
        {[
          { stage: 'Academics', done: true },
          { stage: 'Test Scores', done: true },
          { stage: 'Research', done: true },
          { stage: 'Work Exp.', done: false, active: true },
          { stage: 'Finances', done: false },
        ].map(s => (
          <div key={s.stage} className="flex items-center gap-2.5">
            <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${
              s.done ? 'bg-mint' : s.active ? 'bg-iris animate-pulse' : 'bg-mist border border-mist'
            }`}>
              {s.done && <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1.5 4L3 5.5L6.5 2" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>}
            </div>
            <span className={`text-xs ${s.done ? 'text-slate line-through' : s.active ? 'font-medium text-ink' : 'text-slate'}`}>
              {s.stage}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    num: '03',
    label: 'Research',
    title: 'Get matched, stay on track',
    desc: 'Candidate score, university basket with fit analysis, auto alerts, and draft documents — all from one agent.',
    color: '#F59E0B',
    bg: '#FFFBEB',
    visual: (
      <div className="space-y-2">
        <div className="glass-card rounded-xl p-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-display font-700 text-ink">Candidate Score</span>
            <span className="font-mono-custom text-sm font-medium text-iris">87 / 100</span>
          </div>
          <div className="score-bar">
            <motion.div className="score-fill" initial={{ width: 0 }}
              whileInView={{ width: '87%' }} transition={{ duration: 1.2, ease: [0.22,1,0.36,1] }}
              viewport={{ once: true }} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[['6 unis', 'shortlisted'], ['3', 'deadlines this month'], ['2', 'docs drafted']].map(([n, l]) => (
            <div key={l} className="glass-card rounded-xl p-2.5 text-center col-span-1">
              <p className="font-display font-700 text-lg text-iris">{n}</p>
              <p className="text-[10px] text-slate">{l}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
]

export default function HowItWorks() {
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

  return (
    <section id="how" ref={ref} className="py-28 relative overflow-hidden">
      <div className="orb w-96 h-96 bg-iris/10 top-1/2 -right-20 -translate-y-1/2" />
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16" data-reveal>
          <span className="section-label mb-4">How it works</span>
          <h2 className="font-display font-800 text-4xl text-ink mt-4 tracking-tight">
            From scattered to structured<br />
            <span className="text-gradient">in three steps</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 relative" data-reveal>
          {/* Connecting line */}
          <div className="hidden md:block absolute top-8 left-1/6 right-1/6 h-px bg-gradient-to-r from-iris via-violet to-amber opacity-30" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22,1,0.36,1] }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: step.bg }}>
                  <span className="font-mono-custom text-xs font-medium" style={{ color: step.color }}>
                    {step.num}
                  </span>
                </div>
                <span className="section-label" style={{
                  background: step.bg, color: step.color,
                  border: `1px solid ${step.color}25`
                }}>
                  {step.label}
                </span>
              </div>

              <h3 className="font-display font-700 text-lg text-ink mb-2 leading-snug">{step.title}</h3>
              <p className="text-sm text-ink-soft leading-relaxed mb-5">{step.desc}</p>

              <div className="bg-pearl rounded-xl p-3 border border-mist">
                {step.visual}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

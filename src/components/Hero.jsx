import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const universities = [
  {
    tier: 'reach', name: 'MIT CSAIL', program: 'MEng Computer Science',
    rank: '#1 QS', tuition: '$58k', match: 74, deadline: 'Dec 15',
    bg: '#FFF1F2', dot: '#F43F5E', text: '#BE123C', badge: '#FFE4E6',
  },
  {
    tier: 'target', name: 'Georgia Tech', program: 'MS Machine Learning',
    rank: '#88 QS', tuition: '$14k', match: 91, deadline: 'Jan 1',
    bg: '#F5F3FF', dot: '#5046E5', text: '#3730A3', badge: '#EDE9FF',
  },
  {
    tier: 'safety', name: 'Arizona State', program: 'MS Computer Science',
    rank: '#290 QS', tuition: '$31k', match: 97, deadline: 'Feb 1',
    bg: '#ECFDF5', dot: '#10B981', text: '#065F46', badge: '#D1FAE5',
  },
]

function UniCard({ uni, delay, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`glass-card rounded-2xl p-4 w-56 ${className}`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-display font-700 text-sm text-ink">{uni.name}</span>
        <span className="text-xs font-medium px-2 py-0.5 rounded-full"
          style={{ background: uni.badge, color: uni.text }}>
          {uni.tier}
        </span>
      </div>
      <p className="text-xs text-slate mb-3 font-medium">{uni.program}</p>
      <div className="flex items-center justify-between text-xs mb-2">
        <span className="text-slate">{uni.rank}</span>
        <span className="font-mono-custom text-ink-soft">{uni.tuition}/yr</span>
      </div>
      <div className="score-bar mb-1">
        <motion.div
          className="score-fill"
          initial={{ width: 0 }}
          animate={{ width: `${uni.match}%` }}
          transition={{ duration: 1.2, delay: delay + 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ background: `linear-gradient(90deg, ${uni.dot}, ${uni.dot}99)` }}
        />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate">Match score</span>
        <span className="font-mono-custom text-xs font-medium" style={{ color: uni.dot }}>
          {uni.match}%
        </span>
      </div>
      <div className="mt-3 pt-3 border-t border-mist flex items-center justify-between">
        <span className="text-xs text-slate">Deadline</span>
        <span className="text-xs font-medium text-iris">{uni.deadline}</span>
      </div>
    </motion.div>
  )
}

function ProfileCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card rounded-2xl p-4 w-48"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-xl bg-iris flex items-center justify-center text-white text-xs font-display font-700">
          AK
        </div>
        <div>
          <p className="text-xs font-display font-700 text-ink">Arjun K.</p>
          <p className="font-mono-custom text-[10px] text-iris">SAA-482091</p>
        </div>
      </div>
      <div className="space-y-2.5">
        {[
          { label: 'GPA', value: '9.1 / 10', pct: 91 },
          { label: 'GRE', value: '329 / 340', pct: 97 },
          { label: 'Research', value: '3 papers', pct: 78 },
        ].map(item => (
          <div key={item.label}>
            <div className="flex justify-between mb-1">
              <span className="text-[10px] text-slate">{item.label}</span>
              <span className="text-[10px] font-medium text-ink">{item.value}</span>
            </div>
            <div className="score-bar">
              <motion.div
                className="score-fill"
                initial={{ width: 0 }}
                animate={{ width: `${item.pct}%` }}
                transition={{ duration: 1.1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl py-2 px-3 text-center"
        style={{ background: 'linear-gradient(135deg, #EDE9FF, #F3E8FF)' }}>
        <p className="font-display font-700 text-iris text-sm">87</p>
        <p className="text-[10px] text-ink-soft">Candidate Score</p>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="orb w-[600px] h-[600px] bg-violet/20 -top-40 -right-40 animate-spin-slow" style={{ animationDuration: '25s' }} />
      <div className="orb w-96 h-96 bg-amber/15 bottom-20 -left-20" />
      <div className="orb w-80 h-80 bg-mint/15 top-1/3 left-1/4" />

      <div className="relative max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* Left — copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="section-label mb-6"
          >
            Now in Beta · ChatGPT & Claude
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-800 text-5xl lg:text-6xl text-ink leading-[1.08] tracking-tight mb-6"
          >
            Your study-abroad brain,{' '}
            <span className="text-gradient">always with you</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-lg text-ink-soft leading-relaxed mb-8 max-w-lg"
          >
            Connect once to ChatGPT or Claude. Your profile, university shortlist, deadlines, 
            and documents — all remembered, always there when a question hits at midnight.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            <a href="#waitlist" className="btn-primary px-7 py-3.5 text-base flex items-center gap-2.5">
              Get early access
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#how" className="btn-ghost px-7 py-3.5 text-base">
              See how it works
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-6"
          >
            {[['42', 'MCP tools'], ['7', 'profile stages'], ['3-day', 'alert window']].map(([n, label]) => (
              <div key={label}>
                <p className="font-display font-700 text-2xl text-ink">{n}</p>
                <p className="text-xs text-slate">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — animated UI preview */}
        <div className="relative flex items-center justify-center h-[520px] lg:h-[580px]">
          {/* Profile card — back left */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 float-card">
            <ProfileCard />
          </div>

          {/* Reach */}
          <div className="absolute right-4 top-8 float-card float-card-2" style={{ rotate: '3deg' }}>
            <UniCard uni={universities[0]} delay={0.3} />
          </div>

          {/* Target */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 float-card float-card-3">
            <UniCard uni={universities[1]} delay={0.45} />
          </div>

          {/* Safety */}
          <div className="absolute right-8 bottom-8 float-card" style={{ rotate: '-2deg' }}>
            <UniCard uni={universities[2]} delay={0.6} />
          </div>

          {/* Center connecting element */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="absolute left-44 top-1/2 -translate-y-1/2 z-10"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-iris animate-ping opacity-20" />
              <div className="absolute inset-0 rounded-full bg-iris/30" style={{ animation: 'pulse-ring 2s ease-out infinite' }} />
              <div className="relative w-10 h-10 rounded-full bg-iris flex items-center justify-center shadow-lg">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M9 3L14 6.5V11.5L9 15L4 11.5V6.5L9 3Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                  <circle cx="9" cy="9" r="2" fill="white"/>
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Alert badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.1 }}
            className="absolute left-6 top-16 glass-card rounded-xl px-3 py-2 flex items-center gap-2 float-card float-card-2"
          >
            <div className="w-6 h-6 rounded-lg bg-amber/20 flex items-center justify-center text-amber text-xs">⚡</div>
            <div>
              <p className="text-[11px] font-display font-700 text-ink">MIT deadline in 3 days</p>
              <p className="text-[10px] text-slate">Via WhatsApp · Study Abroad Agent</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

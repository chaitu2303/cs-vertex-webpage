"use client"

import { useState } from 'react'
import { Zap, Bot, Shield, RefreshCw, TrendingUp, Handshake, Rocket, Settings } from 'lucide-react'
import s from './sections.module.css'

const points = [
  { title: 'Software + Hardware Expertise', desc: 'Full-stack software engineering combined with custom embedded hardware design under one roof.', icon: <Zap size={36} strokeWidth={1.25} aria-hidden="true" /> },
  { title: 'AI, Automation & Robotics', desc: 'Integrating advanced machine learning and physical robotics to solve complex industry bottlenecks.', icon: <Bot size={36} strokeWidth={1.25} aria-hidden="true" /> },
  { title: 'Enterprise-grade Standards', desc: 'Rigorous testing, scalable architecture, and strict security protocols for mission-critical deployments.', icon: <Shield size={36} strokeWidth={1.25} aria-hidden="true" /> },
  { title: 'End-to-End Development', desc: 'From initial prototype to global cloud infrastructure, we handle the complete product lifecycle.', icon: <RefreshCw size={36} strokeWidth={1.25} aria-hidden="true" /> },
  { title: 'Startup to Enterprise Scalability', desc: 'Systems architected to grow seamlessly with your business demands without technical debt.', icon: <TrendingUp size={36} strokeWidth={1.25} aria-hidden="true" /> },
  { title: 'Transparent Collaboration', desc: 'Direct access to your engineering team, regular sprint reviews, and full project visibility.', icon: <Handshake size={36} strokeWidth={1.25} aria-hidden="true" /> },
  { title: 'Future-ready Tech Stack', desc: 'Leveraging Next.js, Rust, Python AI, and modern cloud ecosystems for unmatched performance.', icon: <Rocket size={36} strokeWidth={1.25} aria-hidden="true" /> },
  { title: 'Long-term Support', desc: 'Dedicated maintenance, ongoing reliability improvements, and continuous feature integration post-launch.', icon: <Settings size={36} strokeWidth={1.25} aria-hidden="true" /> }
]

export function WhyChooseUs() {
  const [open, setOpen] = useState(0)

  return (
    <ul className={s.reasons}>
      {points.map((pt, i) => {
        const num = String(i + 1).padStart(2, '0')
        return (
          <li key={pt.title} className={s.reason}>
            <h3 className={s.reasonHead}>
              <button type="button" id={`why-btn-${i}`} className={s.reasonBtn} aria-expanded={open === i} aria-controls={`why-panel-${i}`} onClick={() => setOpen(i)}>
                <span className={s.reasonNum}>{num}</span>
                {pt.title}
              </button>
            </h3>
            <div id={`why-panel-${i}`} role="region" aria-labelledby={`why-btn-${i}`} className={s.stage} data-num={num} hidden={open !== i}>
              <div>{pt.icon}</div>
              <strong aria-hidden="true">{pt.title}</strong>
              <p>{pt.desc}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

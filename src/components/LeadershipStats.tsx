"use client"

import { useEffect, useState, useRef } from 'react'

function AnimatedCounter({ end, duration }: { end: number, duration: number }) {
  const [count, setCount] = useState(end)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    let start = 0
    const increment = end / Math.max(1, duration / 16)
    let timer: ReturnType<typeof setInterval> | null = null

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        start = 0
        setCount(0)
        timer = setInterval(() => {
          start += increment
          if (start >= end) {
            setCount(end)
            if (timer) clearInterval(timer)
          } else {
            setCount(Math.floor(start))
          }
        }, 16)
        observer.disconnect()
      }
    }, { threshold: 0.1 })

    if (ref.current) observer.observe(ref.current)

    return () => {
      observer.disconnect()
      if (timer) clearInterval(timer)
    }
  }, [end, duration])

  return <span ref={ref}>{count}</span>
}

export function LeadershipStats({ teamCount = 5 }: { teamCount?: number }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', marginBottom: '60px', borderTop: '1px solid #222', borderBottom: '1px solid #222', padding: '40px 0' }}>
      
      <div style={{ textAlign: 'center' }}>
        <h4 style={{ fontSize: '48px', margin: '0 0 10px', color: 'var(--acid)', fontWeight: 'bold' }}>
          <AnimatedCounter end={teamCount} duration={1000} />
        </h4>
        <p style={{ fontSize: '13px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>Core Team Members</p>
      </div>

      <div style={{ textAlign: 'center' }}>
        <h4 style={{ fontSize: '48px', margin: '0 0 10px', color: 'var(--acid)', fontWeight: 'bold' }}>
          <AnimatedCounter end={100} duration={1500} /><span>%</span>
        </h4>
        <p style={{ fontSize: '13px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>Software + Hardware Expertise</p>
      </div>

      <div style={{ textAlign: 'center' }}>
        <h4 style={{ fontSize: '48px', margin: '0 0 10px', color: 'var(--acid)', fontWeight: 'bold' }}>
          <AnimatedCounter end={2} duration={1000} />
        </h4>
        <p style={{ fontSize: '13px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>AI, Robotics & IoT Specialists</p>
      </div>

      <div style={{ textAlign: 'center' }}>
        <h4 style={{ fontSize: '48px', margin: '0 0 10px', color: 'var(--acid)', fontWeight: 'bold' }}>
          <AnimatedCounter end={4} duration={1500} /><span>+</span>
        </h4>
        <p style={{ fontSize: '13px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>Multi-domain Engineering Team</p>
      </div>

    </div>
  )
}

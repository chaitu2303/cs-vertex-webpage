"use client"

import React, {
  useEffect, useState, useRef, memo,
} from 'react'

/* ─────────────────────────────────────────
   REAL-TIME EXPIRATION LOGIC
   Production Target: 15 August 2026 11:59 PM IST
   UTC Equivalent: 2026-08-15T18:29:00.000Z
───────────────────────────────────────── */
const INDEPENDENCE_THEME_EXPIRES_AT = new Date('2026-08-15T18:29:00.000Z').getTime()
const STORAGE_KEY  = 'csv_ind_dismissed_v9'
const BANNER_H_PX  = 130 

const z2 = (n: number) => String(n).padStart(2, '0')

function remaining() {
  const diff = INDEPENDENCE_THEME_EXPIRES_AT - Date.now()
  if (diff <= 0) return null
  return {
    d: Math.floor(diff / 86_400_000),
    h: Math.floor((diff % 86_400_000) / 3_600_000),
    m: Math.floor((diff % 3_600_000)  /    60_000),
    s: Math.floor((diff %    60_000)  /     1_000),
  }
}

/* ────────────────────────────────────────
   Minimalist Indian Flag SVG
──────────────────────────────────────── */
const IndianFlag = memo(({ size = 16, className = '' }: { size?: number; className?: string }) => {
  return (
    <svg viewBox="0 0 900 600" width={size} height={(size * 2) / 3} className={className} style={{ borderRadius: '2px' }}>
      <rect width="900" height="200" fill="#D6B16A" />
      <rect y="200" width="900" height="200" fill="#FFFFFF" />
      <rect y="400" width="900" height="200" fill="#138808" />
      <g transform="translate(450, 300)">
        <circle r="90" fill="none" stroke="#000080" strokeWidth="15" />
        <circle r="15" fill="#000080" />
        {Array.from({ length: 24 }).map((_, i) => (
          <path key={i} d="M 0 0 L 0 -90" stroke="#000080" strokeWidth="5" transform={`rotate(${i * 15})`} />
        ))}
      </g>
    </svg>
  )
})
IndianFlag.displayName = 'IndianFlag'

/* ────────────────────────────────────────
   Sleek MNC-Style Ashoka Chakra
──────────────────────────────────────── */
const HudChakra = memo(({ size = 24, className = '' }: { size?: number; className?: string }) => {
  const cx = 50, cy = 50, R = 46, hub = 5, inner = 9
  const spokes = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * 2 * Math.PI - Math.PI / 2
    return {
      x1: cx + inner * Math.cos(a), y1: cy + inner * Math.sin(a),
      x2: cx + R     * Math.cos(a), y2: cy + R     * Math.sin(a),
    }
  })

  return (
    <svg
      viewBox="0 0 100 100"
      width={size} height={size}
      className={className}
      aria-hidden="true"
      style={{ overflow: 'visible' }}
    >
      <defs>
        <filter id="hud-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      <g stroke="#3366FF" fill="none" filter="url(#hud-glow)">
        <circle cx={cx} cy={cy} r={R} strokeWidth="2" strokeDasharray="2 4" />
        <circle cx={cx} cy={cy} r={R-2} strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r={R+4} strokeWidth="1" opacity="0.6" />
        <g className="csv-v9-spin-reverse" opacity="0.4">
          <circle cx={cx} cy={cy} r={R+10} strokeWidth="0.5" strokeDasharray="1 6" stroke="#fff" />
        </g>
        {spokes.map((s, i) => (
          <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} strokeWidth="1" opacity="0.9" />
        ))}
        <circle cx={cx} cy={cy} r={inner} strokeWidth="2" />
        <circle cx={cx} cy={cy} r={hub} fill="#3366FF" stroke="none" />
      </g>
    </svg>
  )
})
HudChakra.displayName = 'HudChakra'

/* ────────────────────────────────────────
   Premium Event Timer Unit
──────────────────────────────────────── */
const EventTimerUnit = memo(({ val, label }: { val: number; label: string }) => {
  return (
    <div className="csv-v9-timer-col">
      <div className="csv-v9-timer-scan" />
      <div className="csv-v9-timer-val">{z2(val)}</div>
      <div className="csv-v9-timer-label">{label}</div>
    </div>
  )
})
EventTimerUnit.displayName = 'EventTimerUnit'

/* ════════════════════════════════════════
   MAIN BANNER COMPONENT
════════════════════════════════════════ */
export function IndependenceDayBanner() {
  const [time,      setTime]      = useState<ReturnType<typeof remaining>>(null)
  const [active,    setActive]    = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const [mounted,   setMounted]   = useState(false)
  const networkRef                = useRef<HTMLCanvasElement>(null)

  /* ── instant revert ── */
  const revertTheme = () => {
    document.documentElement.classList.remove('theme-independence')
    document.body.style.paddingTop = ''
    document.documentElement.style.removeProperty('--ind-offset')
    setActive(false)
    setDismissed(true)
  }

  /* ── bootstrap & real-time check ── */
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setMounted(true)
      if (localStorage.getItem(STORAGE_KEY)) { setDismissed(true); return }

      const t = remaining()
      if (!t) return

      setTime(t)
      setActive(true)

      document.documentElement.classList.add('theme-independence')
      document.body.style.paddingTop = `${BANNER_H_PX}px`
      document.documentElement.style.setProperty('--ind-offset', `${BANNER_H_PX}px`)
    })
    return () => cancelAnimationFrame(raf)
  }, [])

  /* ── auto-expiry tick ── */
  useEffect(() => {
    if (!active) return
    const id = setInterval(() => {
      const t = remaining()
      if (!t) {
        revertTheme()
      } else {
        setTime(t)
      }
    }, 1000)
    return () => clearInterval(id)
  }, [active])

  function dismiss() {
    localStorage.setItem(STORAGE_KEY, '1')
    revertTheme()
  }

  /* ── Technology + India Network Visualization ── */
  useEffect(() => {
    if (!active || !networkRef.current) return
    const canvas = networkRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    // Very subtle nodes connecting India's tech future
    // Darker, more premium colors for the background network
    const colors = ['rgba(217,102,0,0.3)', 'rgba(255,255,255,0.15)', 'rgba(12,89,5,0.3)']
    let nodes: {x: number, y: number, vx: number, vy: number, c: string}[] = []
    
    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
      
      const isMobile = window.innerWidth < 768
      const nodeCount = isMobile ? 12 : 25 // Reduced for cleaner look
      
      nodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * canvas.offsetWidth,
        y: Math.random() * canvas.offsetHeight,
        vx: (Math.random() - 0.5) * 0.2, // Slower
        vy: (Math.random() - 0.5) * 0.2,
        c: colors[Math.floor(Math.random() * colors.length)]
      }))
    }
    
    window.addEventListener('resize', resize)
    resize()

    let req: number
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      
      // Update & Draw Nodes
      nodes.forEach(n => {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > w) n.vx *= -1
        if (n.y < 0 || n.y > h) n.vy *= -1
        
        ctx.beginPath()
        ctx.arc(n.x, n.y, 1.2, 0, Math.PI * 2)
        ctx.fillStyle = n.c
        ctx.fill()
      })
      
      // Draw Connections (Subtle Network)
      ctx.lineWidth = 0.5
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.sqrt(dx*dx + dy*dy)
          if (dist < 100) {
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `rgba(255,255,255,${0.05 - dist/2000})` // Extremely faint
            ctx.stroke()
          }
        }
      }
      req = requestAnimationFrame(animate)
    }
    animate()
    
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(req)
    }
  }, [active])

  if (!mounted || !active || dismissed || !time) return null

  const { d, h, m, s } = time

  return (
    <>
      <div
        className="csv-v9-banner"
        role="banner"
        aria-label="Indian Independence Day Campaign"
      >
        {/* ─ Cinematic Atmosphere Layer ─ */}
        <div className="csv-v9-bg">
          <div className="csv-v9-bg-base" />
          
          {/* Sweeping Flare */}
          <div className="csv-v9-flare" />
          
          {/* HUD Crosshairs */}
          <div className="csv-v9-crosshair top-left" />
          <div className="csv-v9-crosshair top-right" />
          <div className="csv-v9-crosshair bottom-left" />
          <div className="csv-v9-crosshair bottom-right" />
          
          {/* Subtle Tricolor Light Trails (Now very faint and smooth) */}
          <div className="csv-v9-trail-wrap">
            <div className="csv-v9-trail csv-v9-trail-sf" />
            <div className="csv-v9-trail csv-v9-trail-wh" />
            <div className="csv-v9-trail csv-v9-trail-gr" />
          </div>
          
          {/* Technology + India Visualization */}
          <canvas ref={networkRef} className="csv-v9-network-canvas" />
          
          <div className="csv-v9-noise" />
        </div>

        {/* ─ Main Content ─ */}
        <div className="csv-v9-inner">
          
          {/* LEFT: Premium Typography & HUD */}
          <div className="csv-v9-identity">
            {/* The Chakra is now part of the identity block, NOT mixed in the background behind the timer */}
            <div className="csv-v9-chakra-badge">
              <HudChakra size={48} className="csv-v9-spin-slow" />
            </div>
            <div className="csv-v9-identity-content">
              <span className="csv-v9-tagline">
                <IndianFlag size={14} className="csv-v9-inline-flag" />
                Building India&apos;s Digital Future
              </span>
              <h2 className="csv-v9-title">
                80th Independence Day
              </h2>
              <p className="csv-v9-subtitle">
                CS Vertex celebrates Freedom, Innovation & Progress
              </p>
            </div>
          </div>

          {/* RIGHT: High-End Minimalist Timer */}
          <div className="csv-v9-timer-wrap">
            <div className="csv-v9-timer-header">
              <span className="csv-v9-timer-dot" /> THEME AUTO-EXPIRES IN
            </div>
            
            <div className="csv-v9-timer-grid">
              <EventTimerUnit val={d} label="DAYS" />
              <EventTimerUnit val={h} label="HOURS" />
              <EventTimerUnit val={m} label="MINS" />
              <EventTimerUnit val={s} label="SECS" />
            </div>
          </div>
        </div>

        {/* ─ Dismiss Button ─ */}
        <button
          className="csv-v9-close"
          onClick={dismiss}
          aria-label="Dismiss banner"
          title="Restore standard theme"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* ═══════════════════ STYLES ═══════════════════ */}
      <style>{`
body:has(.csv-v9-banner) .site-header {
  top: var(--ind-offset, ${BANNER_H_PX}px) !important;
}

/* ──────────────────────────────────────
   SHELL (V9 - MNC EVENT STYLE)
────────────────────────────────────── */
.csv-v9-banner {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: ${BANNER_H_PX}px;
  z-index: 9997;
  overflow: hidden;
  font-family: var(--sans, 'Inter', 'SF Pro Display', sans-serif);
  color: #ffffff;
  background: #050505; /* Base dark color, overlay does the flag */
  animation: csv-fade-in 0.8s ease-out both;
  box-shadow: 0 10px 40px rgba(0,0,0,0.9);
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
@keyframes csv-fade-in {
  from { opacity: 0; transform: translateY(-20px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ──────────────────────────────────────
   ATMOSPHERIC LAYER
────────────────────────────────────── */
.csv-v9-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}
.csv-v9-bg-base {
  position: absolute; inset: 0;
  /* Dark Indian Flag Tricolour Gradient */
  background: linear-gradient(180deg, 
    rgba(255, 153, 51, 0.25) 0%, 
    rgba(255, 153, 51, 0.25) 33.33%, 
    rgba(255, 255, 255, 0.25) 33.33%, 
    rgba(255, 255, 255, 0.25) 66.66%, 
    rgba(19, 136, 8, 0.25) 66.66%, 
    rgba(19, 136, 8, 0.25) 100%
  );
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

/* Sweeping Light Flare */
.csv-v9-flare {
  position: absolute;
  top: 0; left: -100%;
  width: 50%; height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
  transform: skewX(-25deg);
  animation: csv-flare-sweep 8s infinite ease-in-out;
  pointer-events: none;
}
@keyframes csv-flare-sweep {
  0%, 40% { left: -100%; }
  100% { left: 200%; }
}

/* HUD Crosshairs */
.csv-v9-crosshair {
  position: absolute;
  width: 8px; height: 8px;
  opacity: 0.3;
}
.csv-v9-crosshair::before, .csv-v9-crosshair::after {
  content: ''; position: absolute; background: #fff;
}
.csv-v9-crosshair::before { width: 100%; height: 1px; top: 50%; left: 0; transform: translateY(-50%); }
.csv-v9-crosshair::after { width: 1px; height: 100%; left: 50%; top: 0; transform: translateX(-50%); }
.csv-v9-crosshair.top-left { top: 12px; left: 12px; }
.csv-v9-crosshair.top-right { top: 12px; right: 12px; }
.csv-v9-crosshair.bottom-left { bottom: 12px; left: 12px; }
.csv-v9-crosshair.bottom-right { bottom: 12px; right: 12px; }

.csv-v9-network-canvas {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
}

/* Light Trails */
.csv-v9-trail-wrap {
  position: absolute; inset: 0;
  overflow: hidden;
}
.csv-v9-trail {
  position: absolute;
  height: 1px;
  filter: blur(2px);
  opacity: 0.3;
  animation: csv-trail-flow 12s infinite linear;
}
.csv-v9-trail-sf {
  top: 15%; left: -20%; width: 300px;
  background: linear-gradient(90deg, transparent, #D96600, transparent);
}
.csv-v9-trail-wh {
  top: 50%; left: -20%; width: 400px;
  background: linear-gradient(90deg, transparent, #ffffff, transparent);
  animation-delay: -4s; animation-duration: 16s;
}
.csv-v9-trail-gr {
  top: 85%; left: -20%; width: 250px;
  background: linear-gradient(90deg, transparent, #0C5905, transparent);
  animation-delay: -8s; animation-duration: 14s;
}
@keyframes csv-trail-flow {
  0% { transform: translateX(0); }
  100% { transform: translateX(120vw); }
}

/* Noise */
.csv-v9-noise {
  position: absolute; inset: 0;
  opacity: 0.03;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}

/* ──────────────────────────────────────
   INNER LAYOUT
────────────────────────────────────── */
.csv-v9-inner {
  position: relative; z-index: 5;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 clamp(24px, 6vw, 80px);
}

/* ──────────────────────────────────────
   LEFT: TYPOGRAPHY & LOGO
────────────────────────────────────── */
.csv-v9-identity {
  display: flex;
  align-items: center;
  gap: 24px;
}
.csv-v9-chakra-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 72px; height: 72px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(51,102,255,0.2) 0%, transparent 70%);
  border: 1px solid rgba(51,102,255,0.4);
  box-shadow: inset 0 0 15px rgba(51,102,255,0.3), 0 0 20px rgba(0,0,0,0.8);
  flex-shrink: 0;
}
.csv-v9-spin-slow {
  animation: csv-spin 30s linear infinite;
}
.csv-v9-spin-reverse {
  animation: csv-spin 40s linear infinite reverse;
  transform-origin: 50px 50px;
}
@keyframes csv-spin { 100% { transform: rotate(360deg); } }

.csv-v9-identity-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.csv-v9-tagline {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--mono, monospace);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #D96600;
}
.csv-v9-inline-flag {
  box-shadow: 0 0 8px rgba(255,153,51,0.2);
}
.csv-v9-title {
  margin: 0;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: #ffffff;
  text-shadow: 0 2px 10px rgba(0,0,0,0.8);
}
.csv-v9-subtitle {
  margin: 0;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.05em;
  color: rgba(255,255,255,0.7);
  text-transform: uppercase;
  text-shadow: 0 2px 8px rgba(0,0,0,0.8);
}

/* ──────────────────────────────────────
   RIGHT: MNC MINIMALIST TIMER
────────────────────────────────────── */
.csv-v9-timer-wrap {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
  margin-right: 40px;
}
.csv-v9-timer-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--mono, monospace);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: rgba(255,255,255,0.4);
}
.csv-v9-timer-dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  background: #0C5905;
  box-shadow: 0 0 8px #0C5905;
  animation: csv-blink 2s infinite;
}
@keyframes csv-blink { 50% { opacity: 0.3; } }

.csv-v9-timer-grid {
  display: flex;
  align-items: center;
  gap: 12px;
}
.csv-v9-timer-col {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  background: rgba(0,0,0,0.4);
  border: 1px solid rgba(255,255,255,0.1);
  border-top: 1px solid rgba(255,255,255,0.3);
  border-radius: 8px;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  box-shadow: inset 0 0 15px rgba(0,0,0,0.5), 0 4px 15px rgba(0,0,0,0.5);
  overflow: hidden;
}
.csv-v9-timer-scan {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 2px;
  background: rgba(255,255,255,0.3);
  box-shadow: 0 0 10px rgba(255,255,255,0.5);
  animation: csv-scan 3s infinite linear;
}
@keyframes csv-scan {
  0% { top: -10%; opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { top: 110%; opacity: 0; }
}
.csv-v9-timer-val {
  font-family: var(--sans, sans-serif);
  font-size: 26px;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0;
  color: #ffffff;
  line-height: 1.1;
  text-shadow: 0 2px 10px rgba(0,0,0,0.8);
}
.csv-v9-timer-label {
  font-family: var(--mono, monospace);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: rgba(255,255,255,0.5);
}

/* ──────────────────────────────────────
   CLOSE BUTTON
────────────────────────────────────── */
.csv-v9-close {
  position: absolute;
  top: 50%; right: 24px;
  transform: translateY(-50%);
  z-index: 10;
  width: 32px !important; height: 32px !important;
  min-width: 0 !important; max-width: none !important;
  border-radius: 50%;
  background: transparent;
  border: 1px solid transparent;
  color: rgba(255,255,255,0.3);
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: all 0.3s ease;
  flex-shrink: 0;
}
.csv-v9-close:hover {
  background: rgba(255,255,255,0.05);
  color: #ffffff;
  border-color: rgba(255,255,255,0.1);
}

/* ──────────────────────────────────────
   RESPONSIVE
────────────────────────────────────── */
@media (max-width: 1024px) {
  .csv-v9-inner { padding: 0 24px; }
  .csv-v9-close { right: 16px; }
  .csv-v9-timer-wrap { margin-right: 40px; }
}

@media (max-width: 768px) {
  .csv-v9-banner { height: auto !important; padding: 24px 0; }
  body:has(.csv-v9-banner) .site-header { top: 180px !important; }
  
  .csv-v9-inner {
    flex-direction: column;
    padding: 0 16px;
    gap: 24px;
  }
  .csv-v9-identity {
    flex-direction: column;
    text-align: center;
    gap: 16px;
  }
  .csv-v9-timer-wrap {
    align-items: center;
    margin-right: 0;
  }
  .csv-v9-close {
    top: 16px; right: 16px;
    transform: none;
    width: 28px !important; height: 28px !important;
  }
  .csv-v9-title { font-size: 24px; }
  .csv-v9-timer-val { font-size: 28px; }
}

/* ──────────────────────────────────────
   REDUCED MOTION
────────────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  .csv-v9-trail, .csv-v9-spin-slow, .csv-v9-timer-dot {
    animation: none !important;
  }
}
      `}</style>
    </>
  )
}

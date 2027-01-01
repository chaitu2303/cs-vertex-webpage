'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

const STORAGE_KEY = 'cs_vertex_loaded'

/** Shows the branded CS Vertex loading screen once per browser tab session on initial load. */
export function PremiumLoader({ persist = false }: { persist?: boolean }) {
  const [state, setState] = useState<'on' | 'leaving' | 'gone'>('on')

  useEffect(() => {
    if (persist) return

    try {
      if (sessionStorage.getItem(STORAGE_KEY) === '1') {
        const raf = requestAnimationFrame(() => setState('gone'))
        return () => cancelAnimationFrame(raf)
      }
    } catch {
      // sessionStorage unavailable
    }

    let timer: number | undefined
    const minWait = new Promise<void>(r => window.setTimeout(r, 1250))
    const fontsMaxWait = Promise.race([
      document.fonts.ready,
      new Promise<void>(r => window.setTimeout(r, 1400)),
    ])
    let live = true

    Promise.all([minWait, fontsMaxWait]).then(() => {
      if (!live) return
      try {
        sessionStorage.setItem(STORAGE_KEY, '1')
      } catch {
        // ignore storage errors
      }
      setState('leaving')
      timer = window.setTimeout(() => setState('gone'), 420)
    })

    return () => {
      live = false
      window.clearTimeout(timer)
    }
  }, [persist])

  if (state === 'gone') return null

  return (
    <div className={`vx-loader${state === 'leaving' ? ' vx-leaving' : ''}`} role="status" aria-label="Loading CS Vertex">
      <div className="vx-loader-ambient" aria-hidden="true" />
      <div className="vx-loader-rings">
        <span className="vx-ring vx-ring-gold" aria-hidden="true" />
        <span className="vx-ring vx-ring-silver" aria-hidden="true" />
        <div className="vx-loader-logo">
          <Image src="/logo-nav.png" alt="CS Vertex" width={260} height={183} priority />
        </div>
      </div>
      <span className="vx-loader-caption">CS VERTEX</span>
      <div className="vx-loader-line" aria-hidden="true">
        <span className="vx-loader-bar" />
      </div>
      <noscript><style>{'.vx-loader{display:none}'}</style></noscript>
    </div>
  )
}

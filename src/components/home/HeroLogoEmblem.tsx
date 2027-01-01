'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import s from './home.module.css'

export function HeroLogoEmblem() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [canTilt, setCanTilt] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setCanTilt(fine.matches && !reduced.matches)
    const raf = requestAnimationFrame(update)
    fine.addEventListener('change', update)
    reduced.addEventListener('change', update)
    return () => {
      cancelAnimationFrame(raf)
      fine.removeEventListener('change', update)
      reduced.removeEventListener('change', update)
    }
  }, [])

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: Number((-y * 8).toFixed(2)), ry: Number((x * 8).toFixed(2)) })
  }

  const handleLeave = () => {
    if (canTilt) setTilt({ rx: 0, ry: 0 })
  }

  return (
    <div
      className={s.emblem}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div
        className={s.logoStage}
        style={canTilt ? {
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        } : undefined}
      >
        <div className={s.logoGlow} aria-hidden="true" />
        <div className={s.logoOrbit} aria-hidden="true" />
        <div className={s.logoMark}>
          <Image
            src="/logo-nav.png"
            alt="CS Vertex"
            width={840}
            height={590}
            priority
            sizes="(max-width: 900px) 75vw, 440px"
          />
          <div className={s.logoShimmer} aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

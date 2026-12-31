'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import s from '../learning.module.css'

const tabs = ['Internships', 'Courses', 'Workshops']

export function LearningTabs() {
  const pathname = usePathname()
  return (
    <nav className={s.tabs} aria-label="Learning sections">
      {tabs.map(tab => {
        const href = `/learning/${tab.toLowerCase()}`
        return <Link key={tab} href={href} aria-current={pathname === href ? 'page' : undefined}>{tab}</Link>
      })}
    </nav>
  )
}

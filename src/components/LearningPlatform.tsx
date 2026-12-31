"use client"

import { Clock, GraduationCap, Wrench } from 'lucide-react'
import { InternshipApplyButton } from '@/components/RecruitmentButtons'
import Link from 'next/link'
import { useState } from 'react'
import { toast } from 'react-hot-toast'
import s from './sections.module.css'

const NotifyCard = ({ title, interest }: { title: string, interest: string }) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle')
  
  const handleNotify = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    try {
      const res = await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, interest, sourcePage: 'Learning' })
      })
      const data = await res.json()
      
      if (res.ok) {
        setStatus('success')
        setName('')
        setEmail('')
        toast.success("You're on the list! We'll notify you when this becomes available.", { duration: 4000 })
      } else {
        setStatus('error')
        if (res.status === 409) {
           toast.error(data.error || "This email is already subscribed.")
        } else {
           toast.error(data.error || "Something went wrong. Please try again.")
        }
        setTimeout(() => setStatus('idle'), 3000)
      }
    } catch {
      setStatus('error')
      toast.error("Network error. Please try again.")
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  if (status === 'success') {
    return (
      <div className={s.notify} role="status">
        <p><strong>✓ Thank you!</strong> You&apos;ve successfully joined our notification list for {interest}. We&apos;ll notify you as soon as registrations open.</p>
        <button type="button" onClick={() => setStatus('idle')} className={s.btnGold}>Notify Another Email</button>
      </div>
    )
  }

  return (
    <form onSubmit={handleNotify} className={s.notify}>
      <p>{title} will be announced soon. Get notified when we launch.</p>
      <input type="text" aria-label="Your name (optional)" placeholder="Your Name (Optional)" value={name} onChange={e => setName(e.target.value)} />
      <input type="email" aria-label="Your email address" placeholder="Your email address" value={email} onChange={e => setEmail(e.target.value)} required />
      <button type="submit" disabled={status === 'loading'} className={s.btnGold}>
        {status === 'loading' ? 'Subscribing...' : 'Notify Me'}
      </button>
    </form>
  )
}

export interface LearningItem {
  id: string
  title?: string | null
  description?: string | null
  duration?: string | null
  mode?: string | null
  department?: string | null
  location?: string | null
  seats?: number | null
  price?: string | null
  status?: string | null
  level?: string | null
  trainer?: string | null
  date?: string | Date | null
  time?: string | null
  speaker?: string | null
  banner?: string | null
}

interface LearningPlatformProps {
  internships?: LearningItem[]
  courses?: LearningItem[]
  workshops?: LearningItem[]
}

function Ticket({ label, meta, item, left, right, children }: { label: string, meta: string, item: LearningItem, left: string, right: string, children: React.ReactNode }) {
  return (
    <article className={s.ticket}>
      <div className={s.ticketTop}>
        <div className={s.ticketMeta}><span>{label}</span><span>{meta}</span></div>
        <h4>{item.title}</h4>
        <p>{item.description}</p>
      </div>
      <div className={s.stub}>
        <div className={s.facts}><span>{left}</span><span>{right}</span></div>
        <div className={s.btnRow}>{children}</div>
      </div>
    </article>
  )
}

export function LearningPlatform({ internships = [], courses = [], workshops = [] }: LearningPlatformProps) {
  // Calculate status and parameters dynamically based on counts
  const internshipCount = internships.length
  const courseCount = courses.length
  const workshopCount = workshops.length

  const platforms = [
    {
      id: 'internships',
      title: 'Internships',
      description: 'Gain practical industry experience by working on real-world software, AI, IoT, robotics, and enterprise development projects under the guidance of experienced mentors.',
      statusText: internshipCount > 0 
        ? `${internshipCount} ${internshipCount === 1 ? 'internship' : 'internships'} available`
        : 'No internships available',
      icon: Clock,
      count: internshipCount,
      path: '/learning/internships'
    },
    {
      id: 'courses',
      title: 'Courses',
      description: 'Structured technology learning programs designed to help students and professionals build strong foundations in modern software engineering, AI, cybersecurity, cloud technologies, and embedded systems.',
      statusText: courseCount > 0 
        ? `${courseCount} ${courseCount === 1 ? 'course' : 'courses'} available`
        : 'No courses available',
      icon: GraduationCap,
      count: courseCount,
      path: '/learning/courses'
    },
    {
      id: 'workshops',
      title: 'Workshops',
      description: 'Hands-on technical workshops focused on real-world implementation, problem-solving, engineering best practices, and emerging technologies.',
      statusText: workshopCount > 0 
        ? `${workshopCount} upcoming ${workshopCount === 1 ? 'workshop' : 'workshops'}`
        : 'No workshops scheduled',
      icon: Wrench,
      count: workshopCount,
      path: '/learning/workshops'
    }
  ]

  const cards: Record<string, React.ReactNode> = {
    internships: internships.map(item => (
      <Ticket key={item.id} label="Available" meta={item.duration || 'Flexible'} item={item} left={`Seats: ${item.seats || 'Limited'}`} right={item.location || item.mode || 'Remote'}>
        <Link href="/learning/internships" className={s.btnGhost}>Know More</Link>
        <InternshipApplyButton className={s.btnGold} />
      </Ticket>
    )),
    courses: courses.map(item => (
      <Ticket key={item.id} label="Available" meta={item.duration || 'Self-paced'} item={item} left={`Price: ₹${item.price || 'TBA'}`} right={item.level || 'All Levels'}>
        <Link href="/learning/courses" className={s.btnGhost}>Know More</Link>
        <Link href="/learning/courses" className={s.btnGold}>Enroll Now</Link>
      </Ticket>
    )),
    workshops: workshops.map(item => (
      <Ticket key={item.id} label="Upcoming" meta={item.date ? new Date(item.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }) : 'TBA'} item={item} left={item.location || item.mode || 'Online'} right={item.time || 'TBA'}>
        <Link href="/learning/workshops" className={s.btnGhost}>Know More</Link>
        <Link href="/learning/workshops" className={s.btnGold}>Register</Link>
      </Ticket>
    )),
  }

  return (
    <section id="learning" className={s.light}>
      <div className={s.wrap}>
        <p className={s.kicker}>06 / Learning Platform</p>
        <h2 className={s.title}>Learning <em>Platform</em></h2>
        <p className={s.lede}>Master modern technology stacks through our intensive courses, internships, and industry-expert workshops.</p>

        <div className={s.tracks}>
          {platforms.map(({ id, title, description, statusText, icon: Icon, count, path }) => (
            <div key={id} className={s.track}>
              <div className={s.trackInfo}>
                <Icon size={28} strokeWidth={1.25} aria-hidden="true" />
                <h3>{title}</h3>
                <p className={s.count}>{statusText}</p>
                <p>{description}</p>
                {count > 0 && <Link href={path} className={s.viewAll}>View all {title.toLowerCase()} →</Link>}
              </div>
              {count > 0 ? <div className={s.tickets}>{cards[id]}</div> : <NotifyCard title={title} interest={title} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

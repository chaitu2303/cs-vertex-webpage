import { Metadata } from 'next'
import type React from 'react'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { Header } from '@/components/Header'
import Footer from '@/components/Footer'
import { Megaphone, Pin, Star } from 'lucide-react'
import { getAnnouncementCategoryColor } from '@/lib/announcementCategories'
import s from './announcements.module.css'

export const metadata: Metadata = {
  title: 'Notice Board | CS Vertex — Announcements & Updates',
  description: 'Latest announcements, offers, brochures, recruitment drives and company updates from CS Vertex.',
}

// This page reads live data from the existing Announcement table (same model
// and data the admin panel already manages), so it must not be statically cached.
export const dynamic = 'force-dynamic'

export default async function AnnouncementsPage() {
  const rawAnnouncements = await prisma.announcement.findMany({
    where: {
      published: true,
    },
    orderBy: [
      { isPinned: 'desc' },
      { createdAt: 'desc' },
    ],
    select: {
      id: true,
      title: true,
      category: true,
      content: true,
      fileUrl: true,
      isPinned: true,
      published: true,
      createdAt: true,
      updatedAt: true,
    },
  })

  const announcements = rawAnnouncements
    .filter((a) => {
      const t = (a.title || '').toLowerCase()
      return !t.includes('packages brochure 2026') && !t.includes('recognized for smart iot ecosystems')
    })
    .map((a) => ({
      ...a,
      subtitle: null as string | null,
      offerTag: null as string | null,
      buttonText: null as string | null,
      buttonUrl: null as string | null,
      isFeatured: false,
    }))

  return (
    <>
      <Header />
      <main className={s.page}>
        <section className={s.hero}>
          <div className={s.wrap}>
            <p className={s.kicker}>Notice Board</p>
            <h1 className={s.h1}>Announcements &amp; <em>Updates</em></h1>
            <p className={s.sub}>
              Offers, brochures, recruitment drives, events and company updates from CS Vertex — all in one place.
            </p>
          </div>
        </section>

        <section className={s.light}>
          <div className={s.wrap}>
            {announcements.length === 0 ? (
              <div className={s.none}>
                <Megaphone size={22} aria-hidden="true" />
                <p>No announcements right now. Check back soon.</p>
              </div>
            ) : (
              <div className={s.grid}>
                {announcements.map((a) => (
                  <article key={a.id} className={`${s.card} ${a.isFeatured ? s.featured : ''}`}>
                    {a.fileUrl && (
                      <div className={s.poster}>
                        <img src={a.fileUrl} alt={a.title || a.category} loading="lazy" />
                      </div>
                    )}
                    <div className={s.body}>
                      <div className={s.badges}>
                        <span
                          className={s.badge}
                          style={{ '--category-color': getAnnouncementCategoryColor(a.category) } as React.CSSProperties}
                        >{a.category}</span>
                        {a.offerTag && <span className={s.offerBadge}>{a.offerTag}</span>}
                        {a.isPinned && (
                          <span className={s.pin}>
                            <Pin size={11} aria-hidden="true" /> Pinned
                          </span>
                        )}
                        {a.isFeatured && (
                          <span className={s.feat}>
                            <Star size={11} aria-hidden="true" /> Featured
                          </span>
                        )}
                      </div>

                      {a.title && <h3 className={s.title}>{a.title}</h3>}
                      {a.subtitle && <p className={s.subtitle}>{a.subtitle}</p>}
                      {a.content && <p className={s.desc}>{a.content}</p>}

                      {a.buttonText && a.buttonUrl && (
                        a.buttonUrl.startsWith('http') ? (
                          <a
                            href={a.buttonUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={s.cta}
                          >
                            {a.buttonText}
                          </a>
                        ) : (
                          <Link href={a.buttonUrl} className={s.cta}>
                            {a.buttonText}
                          </Link>
                        )
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

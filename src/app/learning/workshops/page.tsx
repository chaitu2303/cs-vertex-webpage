import { readFromJSON } from '@/lib/cms'
import { prisma } from '@/lib/prisma'
import { createClient } from '@/utils/supabase/server'
import { ApplyButton } from '../components/ApplyButton'
import s from '../learning.module.css'

export const revalidate = 0

export default async function WorkshopsPage() {
  const workshops = await readFromJSON('workshops', () => prisma.workshop.findMany({ 
    where: { published: true },
    orderBy: { date: 'asc' }
  }))
  
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div>
      <h2>Upcoming Workshops</h2>
      
      {workshops.length === 0 ? (
        <div className={s.empty}>
          No upcoming workshops at the moment. Check back later!
        </div>
      ) : (
        <div className={s.cards}>
          {workshops.map(w => (
            <article key={w.id} className={s.card}>
              {w.banner && (
                <div className={s.banner} style={{ backgroundImage: `url(${w.banner})` }} />
              )}
              <div className={s.content}>
                <div className={s.head}>
                  <h3>{w.title}</h3>
                  <span className={s.status}>{w.status}</span>
                </div>
                <p className={s.desc}>{w.description}</p>
                
                <dl className={s.specs}>
                  <div><dt>Date</dt><dd>{w.date ? new Date(w.date).toLocaleDateString() : 'TBA'}</dd></div>
                  <div><dt>Time</dt><dd>{w.time || 'TBA'}</dd></div>
                  <div><dt>Speaker</dt><dd>{w.speaker}</dd></div>
                  <div><dt>Mode</dt><dd>{w.mode}</dd></div>
                </dl>

                {w.status === 'Upcoming' ? (
                  <ApplyButton type="Workshops" itemId={w.id} isLoggedIn={!!user} />
                ) : (
                  <button disabled className={s.closed}>Workshop Ended</button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

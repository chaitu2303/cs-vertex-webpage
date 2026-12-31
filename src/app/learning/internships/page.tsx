import { readFromJSON } from '@/lib/cms'
import { prisma } from '@/lib/prisma'
import { createClient } from '@/utils/supabase/server'
import { ApplyButton } from '../components/ApplyButton'
import s from '../learning.module.css'

export const revalidate = 0

export default async function InternshipsPage() {
  const internships = await readFromJSON('internships', () => prisma.internship.findMany({ 
    where: { published: true },
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      title: true,
      description: true,
      duration: true,
      mode: true,
      location: true,
      requirements: true,
      benefits: true,
      seats: true,
      lastDate: true,
      status: true,
      published: true,
      createdAt: true,
      updatedAt: true,
    },
  }))
  
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div>
      <h2>Available Internships</h2>
      
      {internships.length === 0 ? (
        <div className={s.empty}>
          No internships are currently open for applications. Check back later!
        </div>
      ) : (
        <div className={s.cards}>
          {internships.map(i => (
            <article key={i.id} className={`${s.card} ${s.padded}`}>
              <div className={s.head}>
                <h3>{i.title}</h3>
                <span className={s.status}>{i.status}</span>
              </div>
              <p className={s.desc}>{i.description}</p>
              
              <dl className={s.specs}>
                <div><dt>Duration</dt><dd>{i.duration}</dd></div>
                <div><dt>Mode</dt><dd>{i.mode}</dd></div>
                <div><dt>Location</dt><dd>{i.location}</dd></div>
                <div><dt>Seats</dt><dd>{i.seats}</dd></div>
              </dl>

              {i.status === 'Open' ? (
                <ApplyButton type="Internships" itemId={i.id} isLoggedIn={!!user} />
              ) : (
                <button disabled className={s.closed}>Applications Closed</button>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

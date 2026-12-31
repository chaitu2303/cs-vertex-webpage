import { readFromJSON } from '@/lib/cms'
import { prisma } from '@/lib/prisma'
import { createClient } from '@/utils/supabase/server'
import { ApplyButton } from '../components/ApplyButton'
import s from '../learning.module.css'

export const revalidate = 0

export default async function CoursesPage() {
  const courses = await readFromJSON('courses', () => prisma.course.findMany({ 
    where: { published: true },
    orderBy: { createdAt: 'desc' }
  }))
  
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div>
      <h2>Available Courses</h2>
      
      {courses.length === 0 ? (
        <div className={s.empty}>
          No courses are currently available. Check back later!
        </div>
      ) : (
        <div className={s.cards}>
          {courses.map(c => (
            <article key={c.id} className={s.card}>
              {c.banner && (
                <div className={s.banner} style={{ backgroundImage: `url(${c.banner})` }} />
              )}
              <div className={s.content}>
                <h3>{c.title}</h3>
                <p className={s.desc}>{c.description}</p>
                
                <dl className={s.specs}>
                  <div><dt>Duration</dt><dd>{c.duration}</dd></div>
                  <div><dt>Level</dt><dd>{c.level}</dd></div>
                  <div><dt>Trainer</dt><dd>{c.trainer}</dd></div>
                  <div><dt>Price</dt><dd>{c.price}</dd></div>
                </dl>

                <ApplyButton type="Courses" itemId={c.id} isLoggedIn={!!user} />
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

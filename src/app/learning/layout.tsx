import { Header } from '@/components/Header'
import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import Footer from '@/components/Footer'
import { LearningTabs } from './components/LearningTabs'
import s from './learning.module.css'

export default async function LearningLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <>
      <Header />
      <div className={s.page}>
        <header className={s.hero}>
          <div className={`${s.wrap} ${s.heroRow}`}>
            <div>
              <h1>Learning <em>Platform</em></h1>
              <p>Master modern technology stacks through our intensive programs.</p>
            </div>
            {user ? (
              <Link href="/portal" className={s.account}>My Dashboard</Link>
            ) : (
              <Link href="/portal/login?next=/learning" className={s.account}>Log In</Link>
            )}
          </div>
          <div className={s.wrap}><LearningTabs /></div>
        </header>
        <div className={`${s.wrap} ${s.body}`}>{children}</div>
      </div>
      <Footer />
    </>
  )
}

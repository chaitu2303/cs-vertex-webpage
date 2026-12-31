import s from './home.module.css'
import { HeroLogoEmblem } from './HeroLogoEmblem'

const facts = ['MSME Registered', 'Secure Development', 'End-to-End Solutions', 'Remote Worldwide']

export function HomeHero({
  children,
  ledeText,
}: {
  children?: React.ReactNode
  ledeText?: string | null
}) {
  return (
    <section id="home" className={s.hero}>
      <div className={s.wrap}>
        <div className={s.heroGrid}>
          <div>
            <p className={s.kicker}>Engineering excellence</p>
            <h1 className={s.h1}>
              <span className={s.line}>Enterprise</span>
              <em className={s.line}>Digital</em>
              <span className={s.line}>Engineering</span>
            </h1>
            <p className={s.lede}>{ledeText || 'We engineer secure software, AI-powered solutions, embedded systems, and modern digital platforms for startups, enterprises, and global businesses.'}</p>
            <div className={s.actions}>
              <a href="#consultation" className={s.primary}>Get free consultation →</a>
              <a href="#services" className={s.secondary}>Explore services</a>
            </div>
          </div>
          <HeroLogoEmblem />
        </div>
        <ul className={s.facts}>{facts.map(f => <li key={f}>{f}</li>)}</ul>
        {children}
      </div>
    </section>
  )
}

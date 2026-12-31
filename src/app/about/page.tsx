import { prisma } from '@/lib/prisma'
import { Header } from '@/components/Header'
import Footer from '@/components/Footer'
import { TeamMemberCard } from '@/components/TeamMemberCard'
import { EmptyState } from '@/components/EmptyState'
import { Metadata } from 'next'
import { FadeUp } from '@/components/ui/FadeUp'
import { ArrowUpRight } from 'lucide-react'
import s from './about.module.css'

export const metadata: Metadata = {
  title: 'About | CS Vertex',
  description: 'Learn about CS Vertex, our approach to engineering, and meet our leadership team.',
}

export const dynamic = 'force-dynamic'

const expertise = ['Enterprise Software', 'Artificial Intelligence', 'Embedded Systems', 'IoT', 'Cybersecurity', 'Cloud Computing']
const principles = [
  { no: '01', title: 'Customer-first', desc: 'Prioritizing client success through tailored engineering.' },
  { no: '02', title: 'Quality & innovation', desc: 'Delivering uncompromised quality and cutting-edge solutions.' },
  { no: '03', title: 'Secure development', desc: 'Embedding security into the core of our software lifecycle.' },
  { no: '04', title: 'Long-term partnerships', desc: 'Building trust through transparency and reliability.' },
  { no: '05', title: 'Continuous learning', desc: 'Staying ahead of the curve in a rapidly evolving industry.' },
]

export default async function AboutPage() {
  const rawTeam = await prisma.teamMember.findMany({
    where: { published: true },
    orderBy: { order: 'asc' },
    select: {
      id: true,
      name: true,
      role: true,
      expertise: true,
      bio: true,
      image: true,
      linkedinUrl: true,
      githubUrl: true,
      email: true,
      published: true,
      order: true,
      createdAt: true,
      updatedAt: true,
    },
  })
  const team = rawTeam
    .filter((m) => {
      const n = m.name.toLowerCase()
      return !n.includes('sateesh') && !n.includes('satish')
    })
    .map((m) => ({ ...m, portfolioUrl: null }))

  return (
    <div className={s.page}>
      <Header />
      <main className={s.main}>
        <section className={s.hero} id="about">
          <div className={s.heroInner}>
            <p className={s.eyebrow}><span /> ABOUT CS VERTEX · ENGINEERED WITH INTENT</p>
            <div className={s.heroGrid}>
              <h1>Engineering ideas into <em>real-world systems.</em></h1>
              <div className={s.heroAside}>
                <p>We bring software, artificial intelligence, connected devices and embedded engineering together to build robust digital foundations.</p>
                <a href="#company" className={s.textLink}>Discover our company <ArrowUpRight size={16} /></a>
              </div>
            </div>
            <div className={s.heroRule}>
              <span>01 / WHO WE ARE</span>
              <span>SOFTWARE · AI · IOT · ENGINEERING</span>
            </div>
          </div>
        </section>

        <section id="company" className={s.company}>
          <div className={s.sectionWrap}>
            <div className={s.sectionLabel}><span>02</span><i /> THE COMPANY</div>
            <div className={s.companyGrid}>
              <h2>One engineering partner. <em>Multiple disciplines.</em></h2>
              <div className={s.companyCopy}>
                <h3>Who we are</h3>
                <p>CS Vertex is a technology enterprise specializing in scalable software architecture, artificial intelligence platforms, IoT integrations, and custom hardware engineering. We build robust digital foundations for businesses looking to innovate and scale globally.</p>
                <h3 className={s.subhead}>Technology expertise</h3>
                <div className={s.tags}>{expertise.map(x => <span key={x}>{x}</span>)}</div>
              </div>
            </div>
            <div className={s.capabilityStrip}>
              <div><strong>01</strong><span>Software engineering</span></div>
              <div><strong>02</strong><span>Intelligent systems</span></div>
              <div><strong>03</strong><span>Connected hardware</span></div>
            </div>
          </div>
        </section>

        <section id="vision" className={s.vision}>
          <div className={s.sectionWrap}>
            <div className={s.sectionLabel}><span>03</span><i /> OUR VISION</div>
            <div className={s.visionGrid}>
              <div>
                <p className={s.eyebrowDark}>LOOKING AHEAD</p>
                <h2>Build what’s next.<br /><em>Make it matter.</em></h2>
              </div>
              <div className={s.visionCopy}>
                <p>We envision a future where intelligent enterprise solutions seamlessly integrate software, hardware, and AI to solve the world&apos;s most complex challenges. Our goal is to pioneer the next wave of global digital transformation.</p>
                <div className={s.visionPillars}>
                  <article><span>01</span><h3>Global expansion</h3><p>Scaling our enterprise solutions to serve global markets.</p></article>
                  <article><span>02</span><h3>AI & innovation</h3><p>Pushing the boundaries of artificial intelligence.</p></article>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="mission" className={s.mission}>
          <div className={s.sectionWrap}>
            <div className={s.sectionLabel}><span>04</span><i /> OUR MISSION</div>
            <div className={s.missionHeading}>
              <h2>Principles that shape <em>every build.</em></h2>
              <p>How we approach the work, the systems we create and the partnerships we build.</p>
            </div>
            <div className={s.principles}>
              {principles.map(item => (
                <article key={item.no} className={s.principle}>
                  <span>{item.no}</span><h3>{item.title}</h3><p>{item.desc}</p><i />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="leadership" className={s.leadership}>
          <span id="team" />
          <div className={s.sectionWrap}>
            <div className={s.sectionLabel}><span>05</span><i /> LEADERSHIP & TEAM</div>
            <div className={s.leadershipHeading}>
              <div><h2>People behind <em>the engineering.</em></h2><p>Software engineers, embedded systems specialists, AI innovators and product builders driving the next generation of intelligent solutions.</p></div>
              <span className={s.teamIndex}>CSV / TEAM</span>
            </div>
            {team.length > 0 ? (
              <FadeUp delay={0.1}>
                <div className={s.teamGrid}>
                  {team.map(member => <div className={s.teamItem} key={member.id}><TeamMemberCard member={member} /></div>)}
                </div>
              </FadeUp>
            ) : <EmptyState message="Team Roster Coming Soon" height="300px" />}
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}

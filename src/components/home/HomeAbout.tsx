import s from './home.module.css'

export function HomeAbout({ children }: { children?: React.ReactNode }) {
  return (
    <section id="about" className={s.about}>
      <div className={s.wrap}>
        <div className={s.split}>
          <div>
            <p className={s.kickerDark}>About CS Vertex</p>
            <h2 className={s.h2}>One partner for software and hardware</h2>
          </div>
          <p className={s.statement}>CS Vertex is a premier multi-disciplinary technology and engineering partner. We bridge the gap between complex software systems, Next.js web platforms, and custom embedded IoT PCB hardware design.</p>
        </div>
        <div className={s.pair}>
          <article className={s.mission}>
            <h3>Our mission</h3>
            <p>To empower businesses, clients, and students by architecting scalable systems and deploying robust IoT automation.</p>
          </article>
          <article className={s.vision}>
            <h3>Our vision</h3>
            <p>Pioneering intelligent automation and custom hardware networks that scale seamlessly from local to global operations.</p>
          </article>
        </div>
        {children}
      </div>
    </section>
  )
}

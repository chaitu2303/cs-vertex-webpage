import s from './home.module.css'
import { EmptyState } from '../EmptyState'

type Service = { id: string | number; title: string; description: string }

/** Native <details> gives keyboard-accessible expandable panels without client JavaScript. */
export function HomeServices({ services }: { services: Service[] }) {
  return (
    <section id="services" className={s.services}>
      <div className={`${s.wrap} ${s.serviceGrid}`}>
        <header className={s.sticky}>
          <p className={s.kicker}>Services &amp; technology</p>
          <h2 className={s.h2}>Built end to end</h2>
          <p className={s.lede}>End-to-End Delivery. Quality &amp; Scalability. Long-Term Support across Software, AI, and Hardware.</p>
        </header>
        {services.length ? (
          <div>
            {services.map((x, i) => (
              <details key={x.id} name="home-service" className={s.panel} open={i === 0}>
                <summary><span>{String(i + 1).padStart(2, '0')}</span><h3>{x.title}</h3></summary>
                <div className={s.panelBody}>
                  <p>{x.description}</p>
                  <a href="#consultation">Discuss this service →</a>
                </div>
              </details>
            ))}
          </div>
        ) : <EmptyState message="Services Catalog Coming Soon" height="300px" />}
      </div>
    </section>
  )
}

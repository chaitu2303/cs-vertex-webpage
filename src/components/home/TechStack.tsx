import s from './techstack.module.css'

const layers = [
  { name: 'Intelligence', note: 'Models and automation', items: ['AI Automation', 'Neural Networks', 'Agentic Workflows', 'Computer Vision', 'NLP Models'] },
  { name: 'Software', note: 'Platforms and data', items: ['Next.js Web Apps', 'Prisma Databases', 'Cloud Systems'] },
  { name: 'Hardware', note: 'Devices and machines', items: ['IoT Sensor Mesh', 'Embedded C/C++', 'Robotics & ROS', 'Autonomous Logic'] },
]

export function TechStack() {
  return (
    <section className={s.band} aria-labelledby="tech-stack-title">
      <div className={s.wrap}>
        <header>
          <p className={s.kicker}>Technology ecosystem</p>
          <h2 id="tech-stack-title">Three layers, <em>one system</em></h2>
          <p className={s.lede}>Software, AI, embedded systems and connected technologies, engineered as one ecosystem.</p>
        </header>
        <ol className={s.stack}>
          {layers.map((l, i) => (
            <li key={l.name} className={s.layer} style={{ '--i': i } as React.CSSProperties}>
              <div><h3>{l.name}</h3><p>{l.note}</p></div>
              <ul>{l.items.map(t => <li key={t}>{t}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

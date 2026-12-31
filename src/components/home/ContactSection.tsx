import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react'
import { Linkedin, Instagram } from '@/components/BrandIcons'
import s from '../sections.module.css'

const channels = [
  { label: 'Email', value: 'hello@csvertex.com', href: 'mailto:hello@csvertex.com', Icon: Mail },
  { label: 'Phone', value: '+91 72889 77131', href: 'tel:+917288977131', Icon: Phone },
  { label: 'WhatsApp', value: 'Chat with us', href: 'https://wa.me/917288977131', Icon: MessageCircle },
  { label: 'LinkedIn', value: 'CS Vertex', href: 'https://www.linkedin.com/company/cs-vertex/', Icon: Linkedin },
  { label: 'Instagram', value: '@cs_vertex', href: 'https://www.instagram.com/cs_vertex', Icon: Instagram },
]

export function ContactSection({ children }: { children: React.ReactNode }) {
  return (
    <section id="quote" className={s.dark}>
      <div className={`${s.wrap} ${s.contactGrid}`}>
        <div>
          <p className={s.kicker}>07 / Contact</p>
          <h2 className={s.title}>Start a <em>Project</em></h2>
          <p className={s.lede}>Ready to build? Share your project details and our engineering team will provide a comprehensive technical assessment and budget estimate.</p>
          <ul className={s.channels}>
            {channels.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <Icon size={20} />
                  <span><small>{label}</small>{value}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href="#consultation" className={`${s.btnGhost} ${s.consult}`}>Request consultation <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <div>{children}</div>
      </div>
    </section>
  )
}

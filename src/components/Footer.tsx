import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Mail, MoveUpRight } from 'lucide-react'
import { Linkedin, Instagram } from '@/components/BrandIcons'

const footerGroups = [
  {
    title: 'Company',
    links: [
      ['About Us', '/about'],
      ['Leadership', '/about#team'],
      ['Careers', '/careers'],
      ['Verify Credentials', '/certificate'],
    ],
  },
  {
    title: 'Services',
    links: [
      ['Software Engineering', '/#services'],
      ['AI Solutions', '/#services'],
      ['IoT & Hardware', '/#services'],
      ['Cybersecurity', '/#services'],
    ],
  },
  {
    title: 'Legal',
    links: [
      ['Privacy Policy', '/privacy'],
      ['Terms of Service', '/terms'],
      ['Refund Policy', '/refund-policy'],
    ],
  },
]

export default function Footer() {
  return (
    <footer className="cs-footer">
      <div className="cs-footer-shell">
        <div className="cs-footer-cta">
          <div>
            <span className="cs-footer-kicker">HAVE A PROJECT IN MIND?</span>
            <h2>Let’s engineer what’s next<span>.</span></h2>
            <p>Bring us a challenge. We’ll bring a considered engineering approach.</p>
          </div>
          <a href="#consultation" className="cs-footer-primary">
            Request consultation <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="cs-footer-main">
          <div className="cs-footer-brand">
            <Link href="/" aria-label="CS Vertex home" className="cs-footer-logo">
              <Image src="/logo-nav.png" alt="CS Vertex" width={160} height={54} style={{ objectFit: 'contain' }} />
            </Link>
            <p>We engineer scalable software, AI platforms, IoT systems, and custom hardware. Delivering uncompromised digital transformation for modern enterprises.</p>
            <div className="cs-footer-socials" aria-label="Social media">
              <a href="https://www.linkedin.com/company/cs-vertex/" target="_blank" rel="noreferrer" aria-label="CS Vertex on LinkedIn"><Linkedin size={17} /></a>
              <a href="https://www.instagram.com/cs_vertex" target="_blank" rel="noreferrer" aria-label="CS Vertex on Instagram"><Instagram size={17} /></a>
            </div>
          </div>

          {footerGroups.map((group) => (
            <nav className="cs-footer-group" aria-label={`${group.title} links`} key={group.title}>
              <h3>{group.title}</h3>
              {group.links.map(([label, href]) => (
                <Link href={href} key={label}>{label}<MoveUpRight size={12} aria-hidden="true" /></Link>
              ))}
            </nav>
          ))}

          <div className="cs-footer-group cs-footer-connect">
            <h3>Connect</h3>
            <a href="mailto:hello@csvertex.com" className="cs-footer-email"><Mail size={15} /> hello@csvertex.com</a>
            <span className="cs-footer-status"><i /> Available for enquiries</span>
            <a href="#consultation" className="cs-footer-text-cta">Start a conversation <ArrowUpRight size={14} /></a>
          </div>
        </div>

        <div className="cs-footer-bottom">
          <p>© {new Date().getFullYear()} CS Vertex. Engineered with precision.</p>
          <span>MSME Registered Enterprise</span>
          <Link href="#top" className="cs-footer-top">Back to top <ArrowUpRight size={13} /></Link>
        </div>
      </div>

      <style>{`
        .cs-footer { position:relative; overflow:hidden; color:#d7d8da; background:radial-gradient(ellipse at 78% 0%,rgba(214,177,106,.09),transparent 34%),#08090b; border-top:1px solid rgba(214,177,106,.22); }
        .cs-footer:before { content:""; position:absolute; inset:0; pointer-events:none; opacity:.22; background:linear-gradient(115deg,transparent 0 49.8%,rgba(255,255,255,.035) 50%,transparent 50.2%); }
        .cs-footer-shell { position:relative; z-index:1; width:min(1440px,100%); margin:0 auto; padding:0 clamp(22px,5vw,76px); }
        .cs-footer-cta { display:flex; align-items:center; justify-content:space-between; gap:30px; padding:clamp(42px,6vw,78px) 0; border-bottom:1px solid rgba(255,255,255,.10); }
        .cs-footer-kicker { color:#d6b16a; font:10px var(--mono,monospace); letter-spacing:.18em; }
        .cs-footer-cta h2 { margin:13px 0 8px; color:#f3f1ec; font-size:clamp(30px,4.2vw,58px); line-height:1.06; letter-spacing:-.045em; font-weight:550; }
        .cs-footer-cta h2 span { color:#d6b16a; }
        .cs-footer-cta p { margin:0; color:#9da0a5; font-size:14px; line-height:1.7; }
        .cs-footer-primary { display:inline-flex; align-items:center; gap:14px; flex-shrink:0; padding:15px 19px; color:#101114; background:linear-gradient(135deg,#ead29c,#c69d55); border:1px solid rgba(255,235,195,.65); border-radius:7px; font-size:12px; font-weight:750; letter-spacing:.025em; transition:transform .25s ease,box-shadow .25s ease; }
        .cs-footer-primary:hover { transform:translateY(-3px); box-shadow:0 14px 34px rgba(214,177,106,.2); }
        .cs-footer-main { display:grid; grid-template-columns:minmax(230px,1.8fr) repeat(3,minmax(115px,1fr)) minmax(190px,1.2fr); gap:clamp(22px,3vw,48px); padding:54px 0 48px; }
        .cs-footer-brand p { max-width:300px; margin:20px 0 22px; color:#96999f; font-size:13px; line-height:1.85; }
        .cs-footer-logo { display:inline-flex; align-items:center; min-height:54px; }
        .cs-footer-socials { display:flex; gap:9px; }
        .cs-footer-socials a { display:grid; place-items:center; width:39px; height:39px; color:#c6c8cb; border:1px solid rgba(255,255,255,.13); border-radius:50%; background:rgba(255,255,255,.025); transition:all .22s ease; }
        .cs-footer-socials a:hover { color:#e8cb91; border-color:rgba(214,177,106,.6); background:rgba(214,177,106,.09); transform:translateY(-3px); }
        .cs-footer-group { display:flex; flex-direction:column; align-items:flex-start; gap:14px; }
        .cs-footer-group h3 { margin:5px 0 7px; color:#e8cb91; font:10px var(--mono,monospace); letter-spacing:.16em; text-transform:uppercase; }
        .cs-footer-group a { display:inline-flex; align-items:center; gap:7px; color:#a5a7ac; font-size:12.5px; line-height:1.5; transition:color .2s ease,transform .2s ease; }
        .cs-footer-group a svg { opacity:0; color:#d6b16a; transition:opacity .2s ease; }
        .cs-footer-group a:hover { color:#f1eee7; transform:translateX(3px); }
        .cs-footer-group a:hover svg { opacity:1; }
        .cs-footer-email { gap:8px !important; }
        .cs-footer-email svg { opacity:1 !important; color:#d6b16a; }
        .cs-footer-status { display:flex; align-items:center; gap:8px; margin-top:7px; color:#777d82; font-size:11px; }
        .cs-footer-status i { width:6px; height:6px; border-radius:50%; background:#d6b16a; box-shadow:0 0 12px rgba(214,177,106,.7); }
        .cs-footer-text-cta { margin-top:8px; color:#e8cb91 !important; font-weight:650; }
        .cs-footer-text-cta svg { opacity:1 !important; }
        .cs-footer-bottom { display:flex; align-items:center; justify-content:space-between; gap:18px; min-height:68px; border-top:1px solid rgba(255,255,255,.10); color:#777b82; font:10px var(--mono,monospace); letter-spacing:.04em; }
        .cs-footer-bottom p { margin:0; color:#8b8e94; }
        .cs-footer-top { display:inline-flex; align-items:center; gap:7px; color:#c6c8cb; }
        .cs-footer-top svg { color:#d6b16a; }
        @media(max-width:1050px) { .cs-footer-main { grid-template-columns:1.5fr 1fr 1fr; } .cs-footer-connect { grid-column:2 / 4; } }
        @media(max-width:650px) { .cs-footer-cta { align-items:flex-start; flex-direction:column; } .cs-footer-primary { width:100%; justify-content:space-between; } .cs-footer-main { grid-template-columns:1fr 1fr; gap:32px 20px; padding:38px 0; } .cs-footer-brand { grid-column:1 / -1; } .cs-footer-connect { grid-column:auto; } .cs-footer-bottom { align-items:flex-start; flex-direction:column; justify-content:center; padding:20px 0; gap:11px; } }
        @media(prefers-reduced-motion:reduce) { .cs-footer-primary,.cs-footer-socials a,.cs-footer-group a { transition:none; } }
      `}</style>
    </footer>
  )
}

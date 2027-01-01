import React from 'react'
import Link from 'next/link'
import { Metadata } from 'next'
import { Briefcase, Globe, Rocket, GraduationCap, Handshake, Lightbulb, Award, Lock, TrendingUp } from 'lucide-react'
import { JobApplyButton, InternshipApplyButton } from '@/components/RecruitmentButtons'
import { Header } from '@/components/Header'
import Footer from '@/components/Footer'
import s from './careers.module.css'

export const metadata: Metadata = {
  title: 'Careers | CS Vertex — Join Our Team',
  description: 'Join CS Vertex and help build innovative software, AI, embedded systems, and learning solutions. Explore internships, full-time roles, and opportunities for students and professionals.',
}

export const dynamic = 'force-dynamic'

const values = [
  { Icon: Globe, title: 'Remote-First', desc: 'Work from anywhere. Our team collaborates across cities and time zones with flexibility and trust.' },
  { Icon: Rocket, title: 'Real Projects', desc: 'Work on live client projects, AI products, and internal platforms — not toy exercises.' },
  { Icon: GraduationCap, title: 'Learning Culture', desc: 'Continuous learning is part of our DNA. We support skill development, experimentation, and innovation.' },
  { Icon: Handshake, title: 'Mentorship', desc: 'Get direct guidance from experienced engineers and domain experts throughout your journey.' },
  { Icon: Lightbulb, title: 'Innovation', desc: 'Bring your ideas. We encourage creative problem-solving and engineering excellence.' },
  { Icon: Award, title: 'Certificates', desc: 'Earn verified certificates upon successful program completion to strengthen your professional profile.' },
  { Icon: Lock, title: 'Transparent Process', desc: 'Clear communication, honest feedback, and a respectful working environment at every level.' },
  { Icon: TrendingUp, title: 'Career Growth', desc: 'As we grow, you grow. Early contributors have the opportunity to take on leadership roles.' },
]

const departments = [
  {
    dept: 'Software Engineering',
    desc: 'Build modern web applications, enterprise platforms, APIs, backend systems, admin dashboards, ERP, CRM, SaaS, and mobile applications.',
    skills: ['React', 'Next.js', 'Node.js', 'Python', 'Java', 'MySQL', 'MongoDB'],
  },
  {
    dept: 'Artificial Intelligence & ML',
    desc: 'Develop AI models, intelligent automation systems, computer vision, natural language processing, recommendation engines, and predictive analytics.',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'OpenCV', 'LangChain', 'FastAPI'],
  },
  {
    dept: 'Embedded Systems & IoT',
    desc: 'Design hardware-software integrated solutions using microcontrollers, sensors, IoT platforms, firmware, robotics, and edge computing.',
    skills: ['Embedded C', 'Arduino', 'ESP32', 'Raspberry Pi', 'MQTT', 'IoT Cloud'],
  },
  {
    dept: 'Cybersecurity',
    desc: 'Work on vulnerability assessments, penetration testing, secure coding practices, network security, and infrastructure protection.',
    skills: ['Network Security', 'Pen Testing', 'Secure Coding', 'VAPT', 'Linux'],
  },
  {
    dept: 'UI/UX Design',
    desc: 'Design modern user interfaces, product experiences, brand identity, motion graphics, and interactive digital systems.',
    skills: ['Figma', 'UI Design', 'Motion Design', 'Brand Identity', 'Prototyping'],
  },
  {
    dept: 'Operations & Coordination',
    desc: 'Manage client communication, project documentation, workflow coordination, quality assurance, and team operations.',
    skills: ['Project Management', 'Documentation', 'Client Communication', 'QA'],
  },
]

const internWork = [
  'Live client software projects',
  'Internal product development',
  'Artificial intelligence research & implementation',
  'Embedded systems and IoT prototyping',
  'Web application development',
  'UI/UX design projects',
  'Cybersecurity assessments',
  'Documentation and technical writing',
]

const internGains = [
  { label: 'Certificate', desc: 'Verified certificate upon successful completion based on performance.' },
  { label: 'Industry Mentorship', desc: 'Direct guidance from domain experts and senior engineers.' },
  { label: 'Portfolio Building', desc: 'Real project contributions to showcase to future employers.' },
  { label: 'Resume Support', desc: 'Help crafting a professional resume that highlights your internship work.' },
  { label: 'Interview Prep', desc: 'Mock interviews, technical Q&A, and career guidance sessions.' },
  { label: 'Career Guidance', desc: 'Advice on career paths, specialisations, and industry opportunities.' },
]

const hiringSteps = [
  { step: '01', title: 'Application Submission', desc: 'Send your resume and a brief introduction to hello@csvertex.com with the role or department you are interested in.' },
  { step: '02', title: 'Resume Screening', desc: 'Our team reviews your application to assess your background, skills, and fit for the available opportunities.' },
  { step: '03', title: 'Technical Assessment', desc: 'Shortlisted candidates are given a practical task relevant to the role — a coding challenge, design brief, or technical exercise.' },
  { step: '04', title: 'Interview', desc: 'A conversation with our team to understand your experience, problem-solving approach, and alignment with CS Vertex values.' },
  { step: '05', title: 'Final Selection', desc: 'Selected candidates receive a formal offer or internship confirmation with details of responsibilities and expectations.' },
  { step: '06', title: 'Onboarding', desc: 'We guide you through onboarding, introduce you to the team, set up your tools, and help you contribute from day one.' },
]

export default async function CareersPage() {
  const openPositions: { id: string; title: string; department: string; location: string; type: string }[] = []

  return (
    <>
      <Header />
      <main className={s.page}>
        <section className={s.hero}>
          <div className={s.wrap}>
            <p className={s.kicker}>Careers at CS Vertex</p>
            <h1 className={s.h1}>Build the Future of <em>Technology</em> With Us</h1>
            <div className={s.heroFoot}>
              <p>We&apos;re a remote-first technology startup building innovative software, AI systems, embedded solutions, and learning platforms. We welcome engineers, designers, researchers, and students who are passionate about creating real-world impact.</p>
              <div className={s.actions}>
                <JobApplyButton className={s.primary} />
                <InternshipApplyButton className={s.secondary} />
              </div>
            </div>
          </div>
        </section>

        <section className={s.light}>
          <div className={s.wrap}>
            <p className={s.kicker}>Join us</p>
            <h2 className={s.h2}>Open Positions</h2>
            {openPositions.length > 0 ? (
              <ul className={s.roles}>
                {openPositions.map((pos) => (
                  <li key={pos.id}>
                    <div>
                      <h3>{pos.title}</h3>
                      <p><Briefcase size={14} aria-hidden="true" /> {pos.department} · {pos.location} · {pos.type}</p>
                    </div>
                    <JobApplyButton className={s.apply} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className={s.none}>No openings available at the moment. Please check again later.</p>
            )}
          </div>
        </section>

        <section className={s.dark}>
          <div className={s.wrap}>
            <p className={s.kicker}>Why CS Vertex</p>
            <h2 className={s.h2}>A Place to Learn, Build, and Grow</h2>
            <p className={s.sub}>CS Vertex is more than a company — it&apos;s a collaborative environment where talent meets opportunity. We believe in building great products through great people.</p>
            <ul className={s.values}>
              {values.map(({ Icon, title, desc }) => (
                <li key={title}>
                  <Icon size={26} strokeWidth={1.25} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.light}>
          <div className={`${s.wrap} ${s.split}`}>
            <div>
              <p className={s.kicker}>Opportunities</p>
              <h2 className={s.h2}>Areas We&apos;re Building In</h2>
              <p className={s.sub}>CS Vertex is growing across multiple technology domains. Whether you&apos;re a seasoned professional or a motivated student, there&apos;s a place for you.</p>
            </div>
            <div className={s.depts}>
              {departments.map((d, i) => (
                <details key={d.dept} name="department" open={i === 0}>
                  <summary><h3>{d.dept}</h3></summary>
                  <p>{d.desc}</p>
                  <ul>{d.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="internship" className={s.dark}>
          <div className={s.wrap}>
            <p className={s.kicker}>Internship Program</p>
            <h2 className={s.h2}>Real Experience. Real Projects.</h2>
            <p className={s.sub}>Our internship program is designed for students and fresh graduates who want to gain practical industry exposure by working on live projects under the guidance of experienced mentors.</p>
            <div className={s.intern}>
              <div className={s.work}>
                <h3>What Interns Work On</h3>
                <ul>{internWork.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
              <div>
                <h3>What You Gain</h3>
                <dl className={s.gains}>
                  {internGains.map(b => (
                    <div key={b.label}><dt>{b.label}</dt><dd>{b.desc}</dd></div>
                  ))}
                </dl>
              </div>
            </div>
            <p className={s.note}>Internship schedules, fees, duration, batch availability, and eligibility criteria may change. Updated details are shared via official channels at the time of application. Certificates are issued upon successful completion based on performance evaluation.</p>
          </div>
        </section>

        <section className={s.light}>
          <div className={s.wrap}>
            <p className={s.kicker}>Hiring Process</p>
            <h2 className={s.h2}>How to Join CS Vertex</h2>
            <p className={s.sub}>Our selection process is straightforward, transparent, and focused on finding people who are genuinely passionate about technology and building things.</p>
            <ol className={s.steps}>
              {hiringSteps.map(step => (
                <li key={step.step}>
                  <span>{step.step}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={s.cta}>
          <div className={s.wrap}>
            <h2 className={s.h2}>Ready to Join the Team?</h2>
            <p className={s.sub}>Send your resume and a brief introduction to our team. We&apos;d love to hear from you.</p>
            <div className={s.actions}>
              <JobApplyButton className={s.primary} text="Send Application" />
              <InternshipApplyButton className={s.secondary} text="View Internships" />
            </div>
            <a className={s.mail} href="mailto:hello@csvertex.com">hello@csvertex.com</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

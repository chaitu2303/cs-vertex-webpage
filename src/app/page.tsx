import { Mail, Phone, CheckCircle, FileText } from 'lucide-react'
import { Linkedin, Instagram } from '@/components/BrandIcons'
import { prisma } from '@/lib/prisma'
import { Header } from '../components/Header'
import { HomeHero } from '../components/home/HomeHero'
import { HomeAbout } from '../components/home/HomeAbout'
import { TechStack } from '../components/home/TechStack'
import { HomeServices } from '../components/home/HomeServices'
import { ProjectCard } from '../components/ProjectCard'
import nextDynamic from 'next/dynamic'
const ProjectsShowcase = nextDynamic(() => import('../components/ProjectsShowcase').then(m => m.ProjectsShowcase))
const PosterGallery = nextDynamic(() => import('@/components/PosterGallery').then(m => m.PosterGallery))
const LearningPlatform = nextDynamic(() => import('../components/LearningPlatform').then(m => m.LearningPlatform))
const OurProcess = nextDynamic(() => import('../components/OurProcess').then(m => m.OurProcess))
const ClientReviews = nextDynamic(() => import('../components/ClientReviews').then(m => m.ClientReviews))
const FeedbackForm = nextDynamic(() => import('../components/FeedbackForm').then(m => m.FeedbackForm))
const MultiStepQuoteForm = nextDynamic(() => import('../components/MultiStepQuoteForm').then(m => m.MultiStepQuoteForm))
const WhyChooseUs = nextDynamic(() => import('../components/WhyChooseUs').then(m => m.WhyChooseUs))

export const dynamic = 'force-dynamic'
import Footer from '@/components/Footer'
import { HeroLogoAnimation } from '../components/HeroLogoAnimation'
import { HeroSection } from '../components/HeroSection'
import { NoticeBoard } from '../components/NoticeBoard'

import { DevelopmentProcess } from '../components/DevelopmentProcess'
import { Newsletter } from '../components/Newsletter'
import { TeamMemberCard } from '../components/TeamMemberCard'
import { AnnouncementBanner } from '../components/AnnouncementBanner'
import { AnnouncementsSlider } from '../components/AnnouncementsSlider'
import { QuoteFlowModal } from '../components/QuoteFlowModal'
import { ContactUsButton } from '../components/ContactUsButton'
import { ServiceCard } from '../components/ServiceCard'
import { FormspreeForm } from '../components/FormspreeForm'
import { LeadershipStats } from '../components/LeadershipStats'
import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import Image from 'next/image'
import { ClientsMarquee } from '../components/ClientsMarquee'
import { MsmeLogo } from '@/components/MsmeLogo'

import { EmptyState } from '../components/EmptyState'

import { redirect } from 'next/navigation'
import { OpeningDayBanner } from '../components/launch/OpeningDayBanner'
import { FAQSection } from '../components/FAQ'
import { ContactSection } from '../components/home/ContactSection'
import ui from '../components/sections.module.css'

import { readFromJSON } from '@/lib/cms'

export const revalidate = 0; // force dynamic rendering
export default async function Home({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const params = await searchParams;
  if (params.code) {
    redirect(`/auth/callback?code=${params.code}&next=/portal`)
  }
  const [services, rawProjects, rawAnnouncements, testimonials, rawTeam, internships, courses, workshops, rawFaqs, heroSetting] = await Promise.all([
    readFromJSON('services', () => prisma.service.findMany({
      where: { published: true },
      orderBy: { order: 'asc' },
      select: {
        id: true,
        title: true,
        description: true,
        businessValue: true,
        icon: true,
        deliverables: true,
        industries: true,
        published: true,
        order: true,
        createdAt: true,
        updatedAt: true,
      },
    })),
    readFromJSON('projects', () => prisma.project.findMany({
      where: { published: true },
      orderBy: { order: 'asc' },
      select: {
        id: true,
        title: true,
        category: true,
        shortSummary: true,
        challenge: true,
        solution: true,
        technologies: true,
        impact: true,
        objectives: true,
        features: true,
        outcomes: true,
        useCase: true,
        image: true,
        published: true,
        order: true,
        createdAt: true,
        updatedAt: true,
      },
    })),
    readFromJSON('announcements', () => prisma.announcement.findMany({
      where: { published: true },
      orderBy: [
        { isPinned: 'desc' },
        { createdAt: 'desc' },
      ],
      select: {
        id: true,
        title: true,
        category: true,
        content: true,
        fileUrl: true,
        isPinned: true,
        published: true,
        createdAt: true,
        updatedAt: true,
      },
    })),
    readFromJSON('testimonials', () => prisma.testimonial.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        clientName: true,
        company: true,
        email: true,
        feedback: true,
        rating: true,
        published: true,
        createdAt: true,
        updatedAt: true,
      },
    })),
    readFromJSON('team', () => prisma.teamMember.findMany({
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
    })),
    readFromJSON('internships', () => prisma.internship.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        description: true,
        duration: true,
        mode: true,
        location: true,
        requirements: true,
        benefits: true,
        seats: true,
        lastDate: true,
        status: true,
        published: true,
        createdAt: true,
        updatedAt: true,
      },
    })),
    readFromJSON('courses', () => prisma.course.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        description: true,
        duration: true,
        level: true,
        trainer: true,
        price: true,
        syllabus: true,
        banner: true,
        published: true,
        createdAt: true,
        updatedAt: true,
      },
    })),
    readFromJSON('workshops', () => prisma.workshop.findMany({
      where: { published: true },
      orderBy: { date: 'asc' },
      select: {
        id: true,
        title: true,
        description: true,
        date: true,
        time: true,
        speaker: true,
        mode: true,
        seats: true,
        banner: true,
        status: true,
        published: true,
        createdAt: true,
        updatedAt: true,
      },
    })),
    readFromJSON('faqs', () => prisma.fAQ.findMany({
      where: { published: true },
      orderBy: { order: 'asc' },
      select: {
        id: true,
        question: true,
        answer: true,
        published: true,
        order: true,
        createdAt: true,
        updatedAt: true,
      },
    })),
    prisma.heroSetting.findFirst({ select: { ledeText: true } }),
  ])

  const projects = rawProjects.map((p) => {
    const isLegacyFoodChain =
      p.title === 'Food Chain Traceability App' &&
      (p.challenge || '').toLowerCase().includes('agricultural')
    return {
      ...p,
      ...(isLegacyFoodChain
        ? {
            title: 'FoodChain',
            shortSummary: 'Supply Chain Tracking platform for Restaurants, NGOs and Food Donation Management.',
            challenge: 'Lack of transparency in the food supply chain and inefficient tracking for food donations.',
            solution: 'An end-to-end web platform that connects restaurants with NGOs, tracking food supply and managing donations securely.',
            technologies: 'React, Express, MongoDB',
            impact: 'Reduces food waste and ensures safe, tracked food distribution to those in need.',
            features: 'Donation Tracking, NGO Portal, Restaurant Dashboard, Analytics, Supply Chain Transparency',
          }
        : {}),
      galleryImages: null,
      github: null,
      liveDemo: null,
      documentation: null,
      isFeatured: false,
      status: 'Active',
    }
  })
  const announcements = rawAnnouncements
    .filter((a) => {
      const t = (a.title || '').toLowerCase()
      return !t.includes('packages brochure 2026') && !t.includes('recognized for smart iot ecosystems')
    })
    .map((a) => ({
      ...a,
      subtitle: null,
      offerTag: null,
      buttonText: null,
      buttonUrl: null,
      isFeatured: false,
      status: 'Active',
      priority: 0,
      order: 0,
      startDate: null,
      endDate: null,
    }))
  const faqCategoryByQuestion: Record<string, string> = {
    'Do you develop custom software according to business requirements?': 'Web',
    'Can you redesign or upgrade an existing website?': 'Web',
    'Do you provide mobile application development?': 'Web',
    'Do you offer AI and automation solutions?': 'AI',
    'What cybersecurity services do you provide?': 'Cybersecurity',
    'Do you build IoT, Embedded Systems, and Robotics projects?': 'IoT',
    'Will I receive source code ownership?': 'Billing',
    'Do you provide hosting, domain registration, and deployment services?': 'Web',
    'Can you migrate my existing website to a new platform?': 'Web',
    'How do I get a quotation?': 'Billing',
  }
  const inferFaqCategory = (question: string) => {
    if (faqCategoryByQuestion[question]) return faqCategoryByQuestion[question]
    const q = question.toLowerCase()
    if (q.includes('website') || q.includes('mobile application') || q.includes('custom software') || q.includes('hosting')) return 'Web'
    if (q.includes('ai ') || q.includes('automation')) return 'AI'
    if (q.includes('cybersecurity')) return 'Cybersecurity'
    if (q.includes('iot') || q.includes('robotics') || q.includes('embedded')) return 'IoT'
    if (q.includes('quotation') || q.includes('billing') || q.includes('source code ownership')) return 'Billing'
    if (q.includes('career') || q.includes('internship')) return 'Careers'
    return 'General'
  }
  const team = rawTeam
    .filter((m) => !(m.name || '').toLowerCase().includes('sateesh'))
    .map((m) => ({ ...m, portfolioUrl: null }))
  const faqs = rawFaqs.map((f) => ({
    ...f,
    category: inferFaqCategory(f.question || ''),
    isPinned: false,
    isFeatured: f.question === 'Why should I choose CS Vertex?',
    viewCount: 0,
  }))
  const clients: { id: string; companyName: string; logoUrl: string; altText?: string | null; websiteUrl?: string | null }[] = []

  const finalMsmePdfUrl = "/assets/msme.pdf"

  const FORMSPREE_NEWSLETTER = "https://formspree.io/f/placeholder-newsletter"

  return (
    <>
      <QuoteFlowModal />

      
      {/* Top Utility Bar */}
      <div className="top-utility-bar" style={{ padding: '12px 4vw', background: '#050505', borderBottom: '1px solid #222', display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
        <div className="utility-group" style={{ display: 'flex', gap: '20px' }}>
          <a href="mailto:hello@csvertex.com" className="group" style={{ color: '#aaa', textDecoration: 'none' }}>
            <Mail size={14} strokeWidth={1.5} className="hover-orange-icon" /> <span style={{ color: '#fff' }}>hello@csvertex.com</span>
          </a>
          <a href="tel:+917288977131" className="group" style={{ color: '#aaa', textDecoration: 'none' }}>
            <Phone size={14} strokeWidth={1.5} className="hover-orange-icon" /> <span style={{ color: '#fff' }}>+91 72889 77131</span>
          </a>
        </div>
        <div className="utility-group" style={{ display: 'flex', gap: '20px' }}>
          <a href="https://www.linkedin.com/company/cs-vertex/" className="group" target="_blank" rel="noopener noreferrer" style={{ color: '#aaa', textDecoration: 'none' }}>
            <Linkedin size={14} strokeWidth={1.5} className="hover-orange-icon" /> <span style={{ color: '#fff' }}>LinkedIn</span>
          </a>
          <a href="https://www.instagram.com/cs_vertex" className="group" target="_blank" rel="noopener noreferrer" style={{ color: '#aaa', textDecoration: 'none' }}>
            <Instagram size={14} strokeWidth={1.5} className="hover-orange-icon" /> <span style={{ color: '#fff' }}>Instagram</span>
          </a>
        </div>
      </div>

      {/* Main Header with dynamic Portal Dropdown */}
      <Header />

      {/* 01. HERO */}
      <HomeHero ledeText={heroSetting?.ledeText}>
        <ClientsMarquee logos={clients} />
      </HomeHero>

      {/* 02. ABOUT */}
      <HomeAbout>
        <LeadershipStats teamCount={team.length} />
        {team.length > 0 && (
          <div id="team" style={{ marginTop: '48px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', marginBottom: '28px' }}>
              <div>
                <p style={{ margin: '0 0 8px', fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#765a22', fontFamily: 'var(--mono)' }}>
                  Core Leadership & Engineering
                </p>
                <h3 style={{ margin: 0, fontSize: 'clamp(26px, 3vw, 36px)', letterSpacing: '-0.03em', color: '#111317', fontWeight: 600 }}>
                  {team.length} Core Team Members
                </h3>
              </div>
              <Link href="/about#leadership" style={{ fontSize: '13px', fontWeight: 700, color: '#765a22', textDecoration: 'none', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Meet Full Team & Profiles →
              </Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '20px' }}>
              {team.map((member) => (
                <TeamMemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        )}
      </HomeAbout>

      {/* 03. SERVICES */}
      <HomeServices services={services} />
      <TechStack />

      {/* OUR PROCESS */}
      <OurProcess />
      {/* 04. FEATURED PROJECTS */}
      <section id="projects" className="systems section-gap">
        <div className="container-1400">
          <div className="systems-top">
            <div className="section-index" style={{marginBottom:0}}><i></i> <span>04</span> <span>/</span> <span>FEATURED PROJECTS</span></div>
            <p>ARCHITECTED FOR SCALE</p>
          </div>
          <div className="project-intro" style={{ margin: '0 0 55px 0' }}>
            <h2 style={{ color: 'var(--acid)' }}>Featured <span style={{ color: 'var(--ink)' }}>Projects</span></h2>
            <p>A portfolio of rigorous software implementations, smart IoT ecosystems, and autonomous robotic solutions deployed globally.</p>
          </div>
          {projects.length > 0 ? (
            <ProjectsShowcase projects={projects} />
          ) : (
            <EmptyState message="Projects Showcase Coming Soon" height="300px" />
          )}
        </div>
      </section>

      {/* 05. WHY CHOOSE CS VERTEX */}
      <section id="why-choose-us" className={ui.dark}>
        <div className={ui.wrap}>
          <p className={ui.kicker}>05 / Why Choose CS Vertex</p>
          <h2 className={ui.title}>Why Choose <em>CS Vertex</em></h2>
          <WhyChooseUs />
        </div>
      </section>

      {/* 06. LEARNING PLATFORM */}
      <LearningPlatform internships={internships} courses={courses} workshops={workshops} />

      {/* 07. CONTACT / REQUEST A QUOTE */}
      <ContactSection>
        <MultiStepQuoteForm />
      </ContactSection>

      {/* 08. YOUR VOICE MATTERS (FEEDBACK) */}
      <FeedbackForm testimonials={testimonials} />

      {/* 09. NOTICE BOARD */}
      <AnnouncementsSlider announcements={announcements} />

      {/* 10. FAQ SECTION */}
      <FAQSection initialFaqs={faqs} />




      {/* FOOTER */}
      <Footer />
    </>
  )
}

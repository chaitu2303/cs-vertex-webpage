import React from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Globe, Mail, ArrowLeft, MapPin } from 'lucide-react'
import { getMemberProfile, resolveImage, LinkedInIcon, GitHubIcon } from '@/data/teamProfiles'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function TeamMemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const cleanSlug = slug.toLowerCase()

  if (cleanSlug.includes('sateesh') || cleanSlug.includes('satish')) {
    notFound()
  }

  const rawTeam = await prisma.teamMember.findMany({
    where: { published: true },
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

  const member = team.find((m) => m.name.toLowerCase().includes(cleanSlug))

  if (!member) {
    notFound()
  }

  const profile = getMemberProfile(member.name)
  const imageSrc = resolveImage(member)
  const bio = member.bio || profile.about
  const websiteUrl = member.portfolioUrl || profile.portfolioUrl

  return (
    <div className="profile-page">
      <nav className="profile-nav">
        <Link href="/about#leadership" className="back-btn">
          <ArrowLeft size={18} /> Back to Team
        </Link>
      </nav>

      <main className="profile-content">
        <header className="profile-header">
          <div className="avatar-container">
            <Image
              src={imageSrc}
              alt={member.name}
              fill
              className="avatar-img"
              style={{ objectPosition: profile.objectPosition || 'center top' }}
              unoptimized
            />
          </div>

          <div className="profile-meta">
            <h1 className="member-name">{member.name}</h1>
            <p className="member-role">{member.role}</p>
            <div className="location">
              <MapPin size={14} aria-hidden="true" />
              <span>India</span>
            </div>

            <div className="socials-row">
              {websiteUrl && websiteUrl !== '#' && (
                <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="social-btn">
                  <Globe size={16} /> Website
                </a>
              )}
              {member.githubUrl && (
                <a href={member.githubUrl} target="_blank" rel="noopener noreferrer" className="social-btn">
                  <GitHubIcon /> GitHub
                </a>
              )}
              {member.linkedinUrl && (
                <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" className="social-btn">
                  <LinkedInIcon /> LinkedIn
                </a>
              )}
              {member.email && (
                <a href={`mailto:${member.email}`} className="social-btn">
                  <Mail size={16} /> Email
                </a>
              )}
            </div>
          </div>
        </header>

        {bio && (
          <section className="profile-section">
            <h2 className="section-title">About</h2>
            <p className="section-text">{bio}</p>
          </section>
        )}
      </main>

      <style>{`
        .profile-page {
          min-height: 100dvh;
          background: #08090b;
          color: #f5f2eb;
          display: flex;
          flex-direction: column;
        }

        .profile-nav {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(8, 9, 11, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          display: flex;
          align-items: center;
          padding: 16px clamp(20px, 5vw, 48px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .back-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #f5f2eb;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(214, 177, 106, 0.22);
          padding: 10px 18px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
          min-height: 44px;
          transition: border-color 0.2s, background 0.2s;
        }

        .back-btn:hover {
          border-color: #d6b16a;
          background: rgba(214, 177, 106, 0.12);
        }

        .profile-content {
          max-width: 920px;
          margin: 0 auto;
          width: 100%;
          padding: clamp(32px, 6vw, 64px) clamp(20px, 5vw, 32px);
        }

        .profile-header {
          display: flex;
          align-items: center;
          gap: clamp(24px, 5vw, 44px);
          margin-bottom: 40px;
          padding-bottom: 36px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          text-align: left;
        }

        .avatar-container {
          position: relative;
          flex-shrink: 0;
          width: clamp(140px, 22vw, 200px);
          height: clamp(140px, 22vw, 200px);
          border-radius: 20px;
          border: 2px solid rgba(214, 177, 106, 0.45);
          overflow: hidden;
          background: #111317;
        }

        .avatar-img {
          object-fit: cover;
        }

        .profile-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          min-width: 0;
        }

        .member-name {
          font-size: clamp(28px, 4vw, 40px);
          font-weight: 700;
          margin: 0 0 8px;
          letter-spacing: -0.025em;
          color: #f5f2eb;
        }

        .member-role {
          font-size: 17px;
          color: #d6b16a;
          font-weight: 600;
          margin: 0 0 12px;
        }

        .location {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          color: #aeb3ba;
          margin-bottom: 20px;
        }

        .socials-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .social-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 16px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          color: #f5f2eb;
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          min-height: 40px;
          transition: border-color 0.2s, background 0.2s;
        }

        .social-btn:hover {
          border-color: rgba(214, 177, 106, 0.6);
          background: rgba(214, 177, 106, 0.1);
        }

        .profile-section {
          margin-bottom: 24px;
        }

        .section-title {
          font-size: 11px;
          font-family: var(--mono, monospace);
          text-transform: uppercase;
          letter-spacing: 0.16em;
          color: #d6b16a;
          font-weight: 700;
          margin: 0 0 14px;
        }

        .section-text {
          font-size: 16px;
          line-height: 1.8;
          color: #c7cbd1;
          margin: 0;
          max-width: 72ch;
        }

        @media (max-width: 640px) {
          .profile-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  )
}

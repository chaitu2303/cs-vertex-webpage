"use client"

import Image from 'next/image'
import { Mail, Globe } from 'lucide-react'

import { TeamMember, resolveImage, LinkedInIcon, GitHubIcon } from '@/data/teamProfiles'
import Link from 'next/link'
/* ─── Team Card (grid tile) ──────────────────────────────────────────── */
export function TeamMemberCard({ member }: { member: TeamMember }) {
  const imageSrc = resolveImage(member)
  
  return (
    <>
      <article className="tmc-card">
        <Link href={`/team/${member.name.toLowerCase().split(' ')[0]}`} className="tmc-card-link" aria-label={`View profile of ${member.name}`} />
        {/* Photo */}
        <div className="tmc-card-photo">
          <Image
            src={imageSrc}
            alt={member.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            quality={90}
            loading="lazy"
            className="tmc-card-img"
            style={{
              objectFit: 'cover',
              objectPosition: 'center top',
            }}
          />
          <div className="tmc-card-photo-overlay" />
          <span className="tmc-role-tag" aria-hidden="true">View Profile →</span>
        </div>

        {/* Info */}
        <div className="tmc-card-info">
          <h3 className="tmc-card-name">{member.name}</h3>
          <p className="tmc-card-role">{member.role}</p>

          {/* Actions */}
          <div className="tmc-card-actions">
            
            <div className="tmc-card-icons">
              {member.portfolioUrl && member.portfolioUrl !== '#' && (
                <a href={member.portfolioUrl} target="_blank" rel="noopener noreferrer" className="tmc-card-icon" title="Portfolio" aria-label={`${member.name}: Portfolio`}>
                  <Globe size={14} />
                </a>
              )}
              {member.githubUrl && (
                <a href={member.githubUrl} target="_blank" rel="noopener noreferrer" className="tmc-card-icon" title="GitHub" aria-label={`${member.name}: GitHub`}>
                  <GitHubIcon />
                </a>
              )}
              {member.linkedinUrl && (
                <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" className="tmc-card-icon" title="LinkedIn" aria-label={`${member.name}: LinkedIn`}>
                  <LinkedInIcon />
                </a>
              )}
              {member.email && (
                <a href={`mailto:${member.email}`} className="tmc-card-icon" title="Email" aria-label={`${member.name}: Email`}>
                  <Mail size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>

      <style>{`
        .tmc-card {
          display: flex;
          flex-direction: column;
          background: linear-gradient(160deg, #13151a 0%, #0b0c0e 100%);
          border: 1px solid rgba(214, 177, 106, 0.16);
          border-radius: 16px;
          overflow: hidden;
          transition: transform 0.42s cubic-bezier(0.2, 0.8, 0.2, 1),
                      box-shadow 0.42s ease,
                      border-color 0.42s ease;
          position: relative;
        }
        .tmc-card::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 16px;
          padding: 1px;
          background: linear-gradient(135deg, rgba(214, 177, 106, 0.6), transparent 55%, rgba(232, 203, 145, 0.45));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.4s ease;
        }
        .tmc-card:hover {
          transform: translateY(-7px);
          border-color: rgba(214, 177, 106, 0.58);
          box-shadow: 0 22px 46px rgba(0, 0, 0, 0.55), 0 0 26px rgba(214, 177, 106, 0.16);
          z-index: 2;
        }
        .tmc-card:hover::after {
          opacity: 1;
        }

        .tmc-card-link { position: absolute; inset: 0; z-index: 1; border-radius: 16px; }
        .tmc-card-link:focus-visible { outline: 2px solid #E8CB91; outline-offset: -3px; }
        .tmc-card-icons { position: relative; z-index: 2; }
        .tmc-card-photo {
          position: relative;
          width: 100%;
          aspect-ratio: 1 / 1;
          background: #090a0c;
          overflow: hidden;
        }
        .tmc-card-img {
          transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), filter 0.6s ease;
          filter: grayscale(25%) contrast(1.03);
        }
        .tmc-card:hover .tmc-card-img {
          transform: scale(1.06);
          filter: grayscale(0%) contrast(1.06);
        }
        .tmc-card-photo-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, transparent 48%, rgba(8, 9, 11, 0.88) 100%);
          pointer-events: none;
          transition: opacity 0.35s ease;
        }
        .tmc-card:hover .tmc-card-photo-overlay {
          opacity: 0.96;
        }
        .tmc-role-tag {
          position: absolute;
          right: 14px;
          bottom: 14px;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(13, 15, 19, 0.86);
          border: 1px solid rgba(214, 177, 106, 0.45);
          color: #e8cb91;
          font: 10px var(--mono, monospace);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          transform: translateY(8px);
          opacity: 0;
          transition: transform 0.35s ease 0.04s, opacity 0.35s ease 0.04s;
          pointer-events: none;
        }
        .tmc-card:hover .tmc-role-tag {
          transform: translateY(0);
          opacity: 1;
        }

        .tmc-card-info {
          padding: 18px 20px 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .tmc-card-name {
          font-size: 18px;
          font-weight: 700;
          color: #f5f2eb;
          margin: 0 0 4px;
          letter-spacing: -0.02em;
          line-height: 1.25;
        }
        .tmc-card-role {
          font-size: 12px;
          color: #D6B16A;
          margin: 0 0 14px;
          line-height: 1.45;
          font-weight: 500;
        }

        .tmc-card-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid rgba(255,255,255,0.07);
          padding-top: 14px;
          margin-top: auto;
        }

        .tmc-card-icons {
          display: flex;
          gap: 6px;
        }
        .tmc-card-icon {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 8px;
          color: #b4b7bd;
          text-decoration: none;
          transition: all 0.25s ease;
        }
        .tmc-card-icon:hover {
          background: #D6B16A;
          border-color: #D6B16A;
          color: #08090b;
        }
        @media (prefers-reduced-motion: reduce) {
          .tmc-card, .tmc-card-img, .tmc-role-tag { transition: none !important; }
        }
      `}</style>
    </>
  )
}


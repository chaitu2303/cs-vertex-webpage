"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { CheckCircle, Home, User, Menu, X, Briefcase, Zap, Shield, HelpCircle, BookOpen, FileText, Award } from 'lucide-react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

import type { User as SupabaseUser } from '@supabase/supabase-js'

export function Header() {
  const [user, setUser] = useState<SupabaseUser | null>(null)
  const [activeSection, setActiveSection] = useState('home')
  const [dropdownOpen, setDropdownOpen] = useState<string>('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleHomeClick = (e: React.MouseEvent) => {
    if (typeof window !== 'undefined' && window.location.pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  useEffect(() => {
    // Fetch User
    import('@/utils/supabase/client').then(({ createClient }) => {
      const supabase = createClient()
      supabase.auth.getUser().then(({ data }) => setUser(data?.user || null))
    })
    const sections = ['home', 'about', 'services', 'projects', 'why-choose-us', 'learning', 'quote', 'leadership', 'company', 'vision', 'mission']
    
    const observerOptions = {
      root: null,
      rootMargin: '-45% 0px -45% 0px',
      threshold: 0
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    
    sections.forEach(id => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => {
      sections.forEach(id => {
        const element = document.getElementById(id)
        if (element) observer.unobserve(element)
      })
    }
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [mobileMenuOpen])

  return (
    <header className="site-header">
      <div className="brand">
        <Link 
          href="/" 
          className="logo" 
          onClick={handleHomeClick}
        >
          <Image src="/logo-nav.png" alt="CS Vertex Logo" width={140} height={50} priority style={{ objectFit: 'contain' }} />
        </Link>
      </div>
      
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link 
          href="/" 
          className={activeSection === 'home' ? 'active' : ''}
          onClick={handleHomeClick}
        >
          Home
          {activeSection === 'home' && <motion.div layoutId="nav-indicator" className="nav-indicator" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
        </Link>
        <div 
          className="nav-dropdown-wrapper" 
          onMouseEnter={() => setDropdownOpen('about')}
          onMouseLeave={() => setDropdownOpen('')}
          onFocus={() => setDropdownOpen('about')}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDropdownOpen('') }}
        >
          <Link 
            href="/about" 
            className={['leadership', 'company', 'vision', 'mission'].includes(activeSection) || activeSection === 'about' ? 'active' : ''}
          >
            <span>About <span className="mobile-chevron">▼</span></span>
            {(['leadership', 'company', 'vision', 'mission'].includes(activeSection) || activeSection === 'about') && <motion.div layoutId="nav-indicator" className="nav-indicator" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
          </Link>
          {dropdownOpen === 'about' && (
            <div className="nav-dropdown">
              <Link href="/about" className="dropdown-link about-link">About Overview</Link>
              <Link href="/about#leadership" className="dropdown-link about-link">Leadership Team</Link>
              <Link href="/about#company" className="dropdown-link about-link">Company</Link>
              <Link href="/about#vision" className="dropdown-link about-link">Vision</Link>
              <Link href="/about#mission" className="dropdown-link about-link">Mission</Link>
            </div>
          )}
        </div>

        <div 
          className="nav-dropdown-wrapper" 
          onMouseEnter={() => setDropdownOpen('services')}
          onMouseLeave={() => setDropdownOpen('')}
          onFocus={() => setDropdownOpen('services')}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDropdownOpen('') }}
        >
          <Link 
            href="/#services" 
            className={activeSection === 'services' ? 'active' : ''}
          >
            <span>Services <span className="mobile-chevron">▼</span></span>
            {activeSection === 'services' && <motion.div layoutId="nav-indicator" className="nav-indicator" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
          </Link>
          {dropdownOpen === 'services' && (
            <div className="nav-dropdown mega-dropdown">
              <div className="mega-col">
                <span className="mega-title">Core Services</span>
                <Link href="/#services" className="dropdown-link">All Services</Link>
                <Link href="/#services" className="dropdown-link">Software Engineering</Link>
                <Link href="/#services" className="dropdown-link">AI Solutions</Link>
                <Link href="/#services" className="dropdown-link">Cybersecurity</Link>
                <Link href="/#services" className="dropdown-link">IoT & Embedded</Link>
              </div>
            </div>
          )}
        </div>

        <Link href="/#projects" className={activeSection === 'projects' ? 'active' : ''}>
          Projects
          {activeSection === 'projects' && <motion.div layoutId="nav-indicator" className="nav-indicator" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
        </Link>
        <Link href="/#why-choose-us" className={activeSection === 'why-choose-us' ? 'active' : ''}>
          Why Choose Us
          {activeSection === 'why-choose-us' && <motion.div layoutId="nav-indicator" className="nav-indicator" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
        </Link>
        
        <div 
          className="nav-dropdown-wrapper" 
          onMouseEnter={() => setDropdownOpen('learning')}
          onMouseLeave={() => setDropdownOpen('')}
          onFocus={() => setDropdownOpen('learning')}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDropdownOpen('') }}
        >
          <Link 
            href="/#learning" 
            className={activeSection === 'learning' ? 'active' : ''}
          >
            <span>Learning <span className="mobile-chevron">▼</span></span>
            {activeSection === 'learning' && <motion.div layoutId="nav-indicator" className="nav-indicator" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
          </Link>
          {dropdownOpen === 'learning' && (
            <div className="nav-dropdown">
              <Link href="/#learning" className="dropdown-link">Learning Home</Link>
              <Link href="/learning/courses" className="dropdown-link">Courses</Link>
              <Link href="/learning/internships" className="dropdown-link">Internships</Link>
              <Link href="/certificate" className="dropdown-link">Verify Certificates</Link>
            </div>
          )}
        </div>

        <div 
          className="portal-menu-wrapper" 
          onMouseEnter={() => setDropdownOpen('portal')}
          onMouseLeave={() => setDropdownOpen('')}
          onFocus={() => setDropdownOpen('portal')}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDropdownOpen('') }}
        >
          <Link 
            href="/portal" 
            className="portal-btn-desktop"
          >
            Customer Portal {user ? <CheckCircle size={14} strokeWidth={2} /> : ''}
          </Link>
          {dropdownOpen === 'portal' && user && (
            <div className="portal-dropdown">
              <Link href="/portal" className="dropdown-link">Dashboard</Link>
              <Link href="/portal/projects" className="dropdown-link">My Projects</Link>
              <Link href="/portal/learning" className="dropdown-link">Learning</Link>
            </div>
          )}
        </div>
      </nav>

      {/* Mobile Menu Toggle button */}
      <button className="menu-toggle-btn" type="button" aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileMenuOpen} aria-controls="csvertex-mobile-menu" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        {mobileMenuOpen ? <X size={24} color="#fff" /> : <Menu size={24} color="#fff" />}
      </button>

      {/* Premium Glassmorphism Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mobile-menu-overlay"
            onClick={(event) => { if (event.target === event.currentTarget) setMobileMenuOpen(false) }}
          >
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="mobile-menu-panel"
              id="csvertex-mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Website navigation"
            >
              <div className="mobile-menu-header">
                <Link href="/" onClick={(e) => { setMobileMenuOpen(false); handleHomeClick(e); }}>
                  <Image src="/logo-nav.png" alt="CS Vertex Logo" width={120} height={40} style={{ objectFit: 'contain' }} />
                </Link>
                <button onClick={() => setMobileMenuOpen(false)} className="close-btn" aria-label="Close menu"><X size={28} color="#fff" /></button>
              </div>

              <div className="mobile-menu-links">
                <Link href="/" onClick={(e) => { setMobileMenuOpen(false); handleHomeClick(e); }} className="mobile-link">
                  <Home size={20} className="mobile-icon" /> Home
                </Link>
                <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="mobile-link">
                  <Briefcase size={20} className="mobile-icon" /> About
                </Link>
                <Link href="/#services" onClick={() => setMobileMenuOpen(false)} className="mobile-link">
                  <Zap size={20} className="mobile-icon" /> Services
                </Link>
                <Link href="/#projects" onClick={() => setMobileMenuOpen(false)} className="mobile-link">
                  <Shield size={20} className="mobile-icon" /> Projects
                </Link>
                <Link href="/#why-choose-us" onClick={() => setMobileMenuOpen(false)} className="mobile-link">
                  <HelpCircle size={20} className="mobile-icon" /> Why Choose Us
                </Link>
                <Link href="/#learning" onClick={() => setMobileMenuOpen(false)} className="mobile-link">
                  <BookOpen size={20} className="mobile-icon" /> Learning
                </Link>
                <div style={{ paddingLeft: '36px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <Link href="/announcements" onClick={() => setMobileMenuOpen(false)} className="mobile-link" style={{ fontSize: '15px' }}>
                    <FileText size={16} className="mobile-icon" /> Notice Board
                  </Link>
                  <Link href="/certificate" onClick={() => setMobileMenuOpen(false)} className="mobile-link" style={{ fontSize: '15px' }}>
                    <Award size={16} className="mobile-icon" /> Verify Certificates
                  </Link>
                </div>
              </div>

              {/* Bottom Sticky Action Bar */}
              <div className="mobile-bottom-actions">
                <Link href="/portal" className="mobile-portal-btn" onClick={() => setMobileMenuOpen(false)}>
                  <User size={18} /> {user ? 'Customer Dashboard' : 'Customer Sign In'}
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .site-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100% !important;
          max-width: 100vw;
          position: sticky;
          top: 0;
          z-index: 9999;
          height: clamp(70px, 8vh, 100px);
          min-height: 70px;
          padding: 0 4vw;
          border-bottom: 1px solid var(--line);
          background: rgba(5, 5, 5, 0.85);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          box-sizing: border-box;
        }

        .brand a {
          display: flex;
          align-items: center;
          cursor: pointer;
        }

        .desktop-nav {
          display: flex;
          gap: 36px;
          align-items: center;
          margin: auto;
        }
        
        .desktop-nav > a, .nav-dropdown-wrapper > a {
          font-family: var(--mono);
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          opacity: 0.62;
          transition: 0.3s;
          padding: 8px 0;
          position: relative;
        }

        .desktop-nav > a:hover, .nav-dropdown-wrapper > a:hover, .desktop-nav > a.active, .nav-dropdown-wrapper > a.active {
          opacity: 1;
          color: var(--acid);
        }

        .desktop-nav > a.active::after, .nav-dropdown-wrapper > a.active::after {
          display: none;
        }

        .desktop-nav > a:hover::after, .nav-dropdown-wrapper > a:hover::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background-color: var(--acid);
          box-shadow: 0 0 8px var(--acid);
        }

        .nav-indicator {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background-color: var(--acid);
          box-shadow: 0 0 8px var(--acid);
        }

        .nav-dropdown-wrapper, .portal-menu-wrapper {
          position: relative;
          display: inline-block;
        }

        .nav-dropdown, .portal-dropdown {
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          background: #111;
          border: 1px solid #333;
          border-radius: 12px;
          padding: 8px;
          min-width: 200px;
          box-shadow: var(--shadow-md);
          display: flex;
          flex-direction: column;
          z-index: 50;
          animation: dropdownFade 0.2s ease-out;
        }

        .mega-dropdown {
          flex-direction: row;
          gap: 40px;
          padding: 30px;
          width: max-content;
        }
        .mega-col {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .mega-title {
          font-size: 11px;
          font-family: var(--mono);
          color: var(--acid);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 10px;
          border-bottom: 1px solid #333;
          padding-bottom: 5px;
        }

        .dropdown-link {
          padding: 8px 12px;
          color: #eee;
          text-decoration: none;
          font-size: 14px;
          border-radius: 6px;
          transition: all 0.2s;
          white-space: nowrap;
        }
        .dropdown-link:hover {
          background: rgba(214,177,106, 0.1);
          color: var(--acid);
          padding-left: 16px;
        }

        .portal-btn-desktop {
          opacity: 1 !important;
          color: #000 !important;
          background: var(--acid) !important;
          padding: 6px 16px !important;
          border-radius: 30px !important;
          font-weight: 700 !important;
          display: flex !important;
          align-items: center !important;
          gap: 5px !important;
          font-size: 13px !important;
          text-transform: uppercase !important;
          letter-spacing: 0.05em !important;
          transition: 0.3s;
        }
        .portal-btn-desktop:hover {
          background: var(--acid-hover) !important;
          box-shadow: var(--glow-acid);
        }

        .menu-toggle-btn {
          display: none;
          background: transparent;
          border: none;
          color: #fff;
          cursor: pointer;
          min-width: 48px;
          min-height: 48px;
          z-index: 9998;
          padding: 0;
        }

        .site-header {
          background: linear-gradient(180deg, rgba(8,9,11,.97), rgba(8,9,11,.88));
          border-bottom-color: rgba(214,177,106,.18);
          box-shadow: 0 12px 36px rgba(0,0,0,.18);
        }
        .brand .logo img { filter: drop-shadow(0 4px 18px rgba(214,177,106,.08)); }
        .desktop-nav { gap: clamp(16px, 2.1vw, 34px); }
        .desktop-nav > a, .nav-dropdown-wrapper > a {
          color: #e8e7e4;
          opacity: .82;
          font-size: 10px;
          letter-spacing: .105em;
        }
        .nav-dropdown, .portal-dropdown {
          top: calc(100% + 14px);
          background: linear-gradient(145deg, #191b20, #0d0f12);
          border: 1px solid rgba(214,177,106,.24);
          border-radius: 14px;
          padding: 10px;
          box-shadow: 0 24px 70px rgba(0,0,0,.58), inset 0 1px rgba(255,255,255,.035);
        }
        .dropdown-link { color: #d8d9dc; padding: 10px 13px; }
        .dropdown-link:focus-visible, .desktop-nav a:focus-visible,
        .menu-toggle-btn:focus-visible, .mobile-link:focus-visible,
        .close-btn:focus-visible, .mobile-portal-btn:focus-visible {
          outline: 2px solid var(--acid-hover);
          outline-offset: 4px;
        }
        .portal-btn-desktop {
          min-height: 42px;
          padding: 0 18px !important;
          border: 1px solid rgba(255,235,195,.55);
          box-shadow: 0 7px 22px rgba(214,177,106,.12);
        }
        .menu-toggle-btn {
          border: 1px solid rgba(214,177,106,.28);
          border-radius: 12px;
          background: rgba(214,177,106,.07);
          transition: background .2s ease, border-color .2s ease, transform .2s ease;
        }
        .menu-toggle-btn:hover { background: rgba(214,177,106,.14); border-color: rgba(214,177,106,.55); }
        .mobile-menu-overlay {
          background: rgba(3,4,6,.72) !important;
          backdrop-filter: blur(14px) !important;
          -webkit-backdrop-filter: blur(14px) !important;
        }
        .mobile-menu-panel {
          background: radial-gradient(ellipse at 100% 0%, rgba(214,177,106,.09), transparent 42%), #101216 !important;
          border-left: 1px solid rgba(214,177,106,.25) !important;
        }
        .mobile-menu-header { border-bottom-color: rgba(214,177,106,.18) !important; }
        .mobile-menu-links { gap: 12px !important; }
        .mobile-link {
          min-height: 48px;
          padding: 10px 13px;
          border: 1px solid transparent;
          border-radius: 10px;
          color: #e7e7e8 !important;
          transition: color .2s ease, background .2s ease, border-color .2s ease, transform .2s ease !important;
        }
        .mobile-link:hover { background: rgba(214,177,106,.075); border-color: rgba(214,177,106,.16); transform: translateX(4px) !important; }
        .mobile-icon { color: var(--acid-hover) !important; }
        .mobile-bottom-actions { background: rgba(0,0,0,.28) !important; border-top-color: rgba(214,177,106,.18) !important; }
        .mobile-portal-btn { border-radius: 9px !important; box-shadow: 0 10px 26px rgba(214,177,106,.13); }
        @media (max-width: 900px) {
          .site-header { height: 72px; min-height: 72px; padding-inline: 5vw; }
          .mobile-menu-panel { width: min(88vw, 430px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .mobile-link, .menu-toggle-btn, .dropdown-link { transition: none !important; }
        }

        @keyframes dropdownFade {
          from { opacity: 0; transform: translateX(-50%) translateY(-10px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }

        /* --- PREMIUM MOBILE MENU --- */
        @media (max-width: 900px) {
          .desktop-nav {
            display: none;
          }
          .menu-toggle-btn {
          display: flex;
          align-items: center;
          justify-content: center;
        }
          
          .mobile-menu-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(0,0,0,0.4);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            z-index: 9998;
            display: flex;
            justify-content: flex-end;
          }

          .mobile-menu-panel {
            width: 85vw;
            max-width: 400px;
            height: 100dvh;
            background: rgba(15, 15, 15, 0.95);
            border-left: 1px solid rgba(255, 255, 255, 0.1);
            display: flex;
            flex-direction: column;
            box-shadow: -20px 0 50px rgba(0,0,0,0.8);
          }

          .mobile-menu-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 24px;
            border-bottom: 1px solid rgba(255,255,255,0.05);
          }

          .close-btn {
            background: rgba(255,255,255,0.1);
            border: none;
            width: 48px;
            height: 48px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
          }

          .mobile-menu-links {
            padding: 30px 24px;
            display: flex;
            flex-direction: column;
            gap: 20px;
            overflow-y: auto;
            flex-grow: 1;
          }

          .mobile-link {
            display: flex;
            align-items: center;
            gap: 16px;
            font-size: 18px;
            font-weight: 500;
            color: #fff;
            text-decoration: none;
            transition: 0.3s;
          }

          .mobile-link:hover {
            color: var(--acid);
            transform: translateX(10px);
          }

          .mobile-icon {
            color: var(--acid);
            opacity: 0.8;
          }

          .mobile-bottom-actions {
            padding: 24px;
            border-top: 1px solid rgba(255,255,255,0.05);
            display: flex;
            gap: 12px;
            background: rgba(0,0,0,0.2);
          }

          .mobile-portal-btn {
            flex-grow: 1;
            background: var(--acid);
            color: #000;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            font-size: 13px;
            min-height: 48px;
            padding: 0 20px;
            border-radius: var(--radius-sm);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            text-decoration: none;
          }
        }
      `}</style>
    </header>
  )
}

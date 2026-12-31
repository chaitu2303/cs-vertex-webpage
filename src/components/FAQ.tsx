"use client"

import React, { useState } from 'react'
import { Search } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import s from './faq.module.css'

type FAQ = {
  id: string
  question: string
  answer: string
  category: string
  isPinned: boolean
  isFeatured: boolean
  viewCount: number
}

const CATEGORIES = ["All", "Web", "AI", "Cybersecurity", "IoT", "Billing", "General", "Careers"]

export function FAQSection({ initialFaqs }: { initialFaqs: FAQ[] }) {
  const faqs = Array.isArray(initialFaqs) ? initialFaqs : []
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [openId, setOpenId] = useState<string | null>(null)
  
  // Track which FAQs have already had their view count incremented this session to avoid spam
  const [viewedFaqs, setViewedFaqs] = useState<Set<string>>(new Set())

  const handleToggle = async (id: string) => {
    if (openId === id) {
      setOpenId(null)
      return
    }
    
    setOpenId(id)

    // Increment view count if not already viewed in this session
    if (!viewedFaqs.has(id)) {
      try {
        await fetch(`/api/public/faqs/${id}/view`, { method: 'PATCH' })
        setViewedFaqs(prev => new Set(prev).add(id))
      } catch (err) {
        console.error("Failed to increment view count", err)
      }
    }
  }

  const normalizedQuery = search.trim().toLowerCase()
  const filteredFaqs = faqs.filter(f => {
    const cat = (f.category || 'General').toLowerCase()
    const matchCat = activeCategory === 'All' || cat === activeCategory.toLowerCase()
    const haystack = `${f.question} ${f.answer}`.toLowerCase()
    const matchSearch = !normalizedQuery || haystack.includes(normalizedQuery)
    return matchCat && matchSearch
  })

  // Sort: Pinned first, then Featured, then by original order
  const sortedFaqs = [...filteredFaqs].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1
    if (!a.isPinned && b.isPinned) return 1
    if (a.isFeatured && !b.isFeatured) return -1
    if (!a.isFeatured && b.isFeatured) return 1
    return 0 // Preserve server order
  })

  // Helper to highlight matching text. The search term is escaped so that
  // characters such as "(" or "?" are matched literally.
  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return text
    const escaped = highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    // With one capture group, matches are always at the odd positions.
    return text.split(new RegExp(`(${escaped})`, 'gi')).map((part, i) =>
      i % 2 ? <mark key={i}>{part}</mark> : part
    )
  }

  return (
    <section id="faq" className={s.section}>
      <div className={s.grid}>
        <div className={s.side}>
          <p className={s.kicker}>10 / FAQ</p>
          <h2 className={s.title}>Frequently Asked <em>Questions</em></h2>
          <p className={s.lede}>Everything you need to know about our services, process, billing, and technology stack.</p>
          <div className={s.search}>
            <Search size={18} aria-hidden="true" />
            <input type="search" aria-label="Search questions" placeholder="Search for answers..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className={s.filters} role="group" aria-label="Filter by category">
            {CATEGORIES.map(cat => (
              <button type="button" key={cat} onClick={() => setActiveCategory(cat)} aria-pressed={activeCategory === cat} className={s.chip}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className={s.list}>
          {sortedFaqs.length > 0 ? (
            sortedFaqs.map(faq => {
              const isOpen = openId === faq.id
              return (
                <div key={faq.id} className={`${s.item} ${isOpen ? s.open : ''}`}>
                  <h3 className={s.q}>
                    <button type="button" onClick={() => handleToggle(faq.id)} aria-expanded={isOpen} aria-controls={`faq-a-${faq.id}`}>
                      <span>
                        {faq.isPinned && <span className={s.tag}>PINNED</span>}
                        {faq.isFeatured && <span className={s.tag}>FEATURED</span>}
                        {highlightText(faq.question, search)}
                      </span>
                      <span className={s.plus} aria-hidden="true">+</span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div id={`faq-a-${faq.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }} className={s.answer}>
                        <p>{highlightText(faq.answer, search)}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })
          ) : (
            <p className={s.empty}>No questions found matching your criteria.</p>
          )}
        </div>
      </div>
    </section>
  )
}

"use client"

import React, { useState, useEffect } from 'react'
import { X, CheckCircle } from 'lucide-react'
import { toast } from 'react-hot-toast'
import s from './consultation.module.css'

export function ConsultationModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    service: '',
    budget: '',
    timeline: '',
    description: ''
  })

  useEffect(() => {
    const handleOpen = () => setIsOpen(true)
    window.addEventListener('open-consultation-modal', handleOpen)
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setIsOpen(false) }
    window.addEventListener('keydown', handleKey)
    
    // Hash trigger if needed
    const checkHash = () => {
      if (window.location.hash === '#consultation') {
        setIsOpen(true)
        window.history.replaceState(null, '', window.location.pathname)
      }
    }
    checkHash()
    window.addEventListener('hashchange', checkHash)
    
    return () => {
      window.removeEventListener('open-consultation-modal', handleOpen)
      window.removeEventListener('hashchange', checkHash)
      window.removeEventListener('keydown', handleKey)
    }
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      // Reset after closing
      if (status === 'success') {
        setTimeout(() => {
          setStatus('idle')
          setFormData({ name: '', company: '', email: '', phone: '', country: '', service: '', budget: '', timeline: '', description: '' })
        }, 500)
      }
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen, status])

  const updateForm = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (!res.ok) throw new Error('Submission failed')
      
      setStatus('success')
    } catch (err) {
      console.error(err)
      setStatus('error')
      toast.error('Failed to submit request. Please try again.')
    }
  }

  if (!isOpen) return null

  return (
    <div className={s.overlay} onClick={() => setIsOpen(false)}>
      <div className={s.dialog} role="dialog" aria-modal="true" aria-label="Request consultation" onClick={e => e.stopPropagation()}>
        
        <button type="button" onClick={() => setIsOpen(false)} className={s.close} aria-label="Close">
          <X size={16} strokeWidth={1.5} />
        </button>

        <div className={s.body}>
          {status === 'success' ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }} className="fade-in">
              <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--acid)', marginBottom: '20px' }}>
                <CheckCircle size={64} strokeWidth={1.5} />
              </div>
              <h2 style={{ fontSize: '24px', marginBottom: '15px', color: '#fff' }}>Thank you!</h2>
              <p style={{ color: '#aaa', fontSize: '15px', lineHeight: 1.6 }}>Our team will contact you shortly.</p>
              <button onClick={() => setIsOpen(false)} style={{ marginTop: '30px', padding: '12px 24px', background: 'var(--acid)', color: '#000', borderRadius: '6px', border: 'none', fontWeight: 600, cursor: 'pointer' }}>
                Close
              </button>
            </div>
          ) : (
            <>
              <h2 style={{ fontSize: '24px', marginBottom: '10px', color: '#fff' }}>Request Consultation</h2>
              <p style={{ color: '#888', marginBottom: '30px', fontSize: '14px' }}>Fill out the details below and our team will get in touch.</p>
              
              <form onSubmit={handleSubmit} className={s.form}>
                <div className={s.row}>
                  <input name="name" required placeholder="Full Name *" aria-label="Full Name" value={formData.name} onChange={updateForm} className={s.field} />
                  <input name="company" placeholder="Company Name" aria-label="Company Name" value={formData.company} onChange={updateForm} className={s.field} />
                </div>
                
                <div className={s.row}>
                  <input type="email" name="email" required placeholder="Email Address *" aria-label="Email Address" value={formData.email} onChange={updateForm} className={s.field} />
                  <input type="tel" name="phone" required placeholder="Phone Number *" aria-label="Phone Number" value={formData.phone} onChange={updateForm} className={s.field} />
                </div>
                
                <input name="country" placeholder="Country" aria-label="Country" value={formData.country} onChange={updateForm} className={s.field} />
                
                <select aria-label="Service required" name="service" required value={formData.service} onChange={updateForm} className={s.field}>
                  <option value="" disabled>Service Required *</option>
                  <option value="Software Engineering">Software Engineering</option>
                  <option value="AI Solutions">AI Solutions</option>
                  <option value="Cybersecurity / VAPT">Cybersecurity / VAPT</option>
                  <option value="IoT & Embedded">IoT & Embedded</option>
                  <option value="Cloud & DevOps">Cloud & DevOps</option>
                  <option value="Other">Other</option>
                </select>
                
                <div className={s.row}>
                  <select aria-label="Estimated budget" name="budget" value={formData.budget} onChange={updateForm} className={s.field}>
                    <option value="" disabled>Estimated Budget</option>
                    <option value="Under $5k">Under $5k</option>
                    <option value="$5k - $15k">$5k - $15k</option>
                    <option value="$15k - $50k">$15k - $50k</option>
                    <option value="$50k+">$50k+</option>
                    <option value="Not Sure">Not Sure</option>
                  </select>
                  <input name="timeline" placeholder="Timeline (e.g., 3 months)" aria-label="Timeline (e.g., 3 months)" value={formData.timeline} onChange={updateForm} className={s.field} />
                </div>

                <textarea name="description" required placeholder="Project Description *" aria-label="Project Description" rows={4} value={formData.description} onChange={updateForm} className={s.field} />
                
                <button type="submit" disabled={status === 'loading'} className={s.submit}>
                  {status === 'loading' ? 'Submitting...' : 'Submit Request'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

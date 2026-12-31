"use client"

import React, { useState, useEffect } from 'react'
import { Briefcase, X, CheckCircle } from 'lucide-react'
import { toast } from 'react-hot-toast'

type ModalType = 'job' | 'internship'

interface RecruitmentModalProps {
  isOpen: boolean
  onClose: () => void
  type: ModalType
}

export function RecruitmentModal({ isOpen, onClose, type }: RecruitmentModalProps) {
  const [openings, setOpenings] = useState<Array<{ id: string; title?: string | null; department?: string | null; location?: string | null; type?: string | null; duration?: string | null; mode?: string | null }>>([])
  const [view, setView] = useState<'loading' | 'no-openings' | 'form' | 'success'>('loading')
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [notifyStatus, setNotifyStatus] = useState<'idle'|'loading'|'success'>('idle')

  useEffect(() => {
    if (!isOpen) return
    let cancelled = false
    const endpoint = type === 'job' ? '/api/recruitment/jobs' : '/api/recruitment/internships'
    Promise.resolve()
      .then(() => {
        if (cancelled) return
        setView('loading')
        setFormData({})
        return fetch(endpoint)
      })
      .then(res => (res ? res.json() : null))
      .then(data => {
        if (cancelled || data === null) return
        if (Array.isArray(data) && data.length > 0) {
          setOpenings(data)
          setView('form')
        } else {
          setView('no-openings')
        }
      })
      .catch(() => {
        if (!cancelled) setView('no-openings')
      })
    return () => { cancelled = true }
  }, [isOpen, type])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setNotifyStatus('loading')
    try {
      const res = await fetch('/api/recruitment/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          type: type === 'job' ? 'Job' : 'Internship'
        })
      })
      const data = await res.json()
      
      if (res.ok) {
        setNotifyStatus('success')
        setFormData({})
        toast.success("You're on the list! We'll notify you when this becomes available.", { duration: 4000 })
        setTimeout(() => setNotifyStatus('idle'), 3000)
      } else {
        setNotifyStatus('idle')
        if (res.status === 409) {
          toast.error(data.error || "This email is already subscribed.")
        } else {
          toast.error(data.error || "Something went wrong. Please try again.")
        }
      }
    } catch (error) {
      console.error(error)
      setNotifyStatus('idle')
      toast.error("Network error. Please try again.")
    }
  }

  const handleApplicationSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    const endpoint = type === 'job' ? '/api/recruitment/jobs' : '/api/recruitment/internships'
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        toast.error(data.error || 'Failed to submit application. Please check all required fields.')
        setSubmitting(false)
        return
      }
      setView('success')
    } catch (error) {
      console.error(error)
      toast.error('Network error. Please try again.')
    }
    setSubmitting(false)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        role="dialog"
        aria-modal="true"
        aria-label={type === 'job' ? 'Job Application' : 'Internship Application'}
        onClick={e => e.stopPropagation()}
      >
        <button type="button" className="close-btn" onClick={onClose} aria-label="Close application modal"><X size={24} /></button>

        {view === 'loading' && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading opportunities...</p>
          </div>
        )}

        {view === 'success' && (
          <div className="success-state">
            <CheckCircle size={64} color="#D6B16A" style={{ marginBottom: '20px' }} />
            <h2>Application Submitted Successfully</h2>
            <p>Thank you for your interest in CS Vertex. Our recruitment team will review your application and contact you if shortlisted.</p>
            <button className="btn-primary" onClick={onClose}>Done</button>
          </div>
        )}

        {view === 'no-openings' && (
          <div className="no-openings-state">
            <Briefcase size={48} color="#D6B16A" style={{ marginBottom: '20px' }} />
            <h2>{type === 'job' ? 'No Current Openings' : 'Internship Applications Closed'}</h2>
            <p>
              {type === 'job' 
                ? "We currently don't have any active job openings. Please check back later or follow our social media pages." 
                : "We are not accepting internship applications at the moment. Please visit again soon."}
            </p>
            
            <form onSubmit={handleNotifySubmit} className="notify-form">
              <h3>Notify Me</h3>
              <p className="sub-text">Leave your details and we&apos;ll let you know when roles open up.</p>
              <input required type="text" placeholder="Full Name" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} />
              <input required type="email" placeholder="Email Address" value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} />
              <input type="tel" placeholder="Phone Number (Optional)" value={formData.phone || ''} onChange={e => setFormData({...formData, phone: e.target.value})} />
              <input required type="text" placeholder="Interested Role (e.g. Frontend Developer)" value={formData.interestedRole || ''} onChange={e => setFormData({...formData, interestedRole: e.target.value})} />
              <button type="submit" disabled={notifyStatus === 'loading' || notifyStatus === 'success'} className="btn-primary" style={{ background: notifyStatus === 'success' ? '#333' : '#D6B16A', color: notifyStatus === 'success' ? '#fff' : '#08090b' }}>
                {notifyStatus === 'loading' ? 'Subscribing...' : notifyStatus === 'success' ? '✓ Subscribed' : 'Notify Me'}
              </button>
            </form>
          </div>
        )}

        {view === 'form' && (
          <div className="form-state">
            <h2>{type === 'job' ? 'Apply for a Position' : 'Internship Application'}</h2>
            <form onSubmit={handleApplicationSubmit} className="application-form">
              
              <div className="form-group">
                <label>Select Role *</label>
                <select required onChange={e => setFormData({...formData, [type === 'job' ? 'careerPositionId' : 'internshipId']: e.target.value})}>
                  <option value="">-- Choose Role --</option>
                  {openings.map(o => (
                    <option key={o.id} value={o.id}>{o.title}</option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group"><label>Full Name *</label><input required type="text" onChange={e => setFormData({...formData, fullName: e.target.value})} /></div>
                <div className="form-group"><label>Email *</label><input required type="email" onChange={e => setFormData({...formData, email: e.target.value})} /></div>
              </div>
              
              <div className="form-row">
                <div className="form-group"><label>Phone *</label><input required type="tel" onChange={e => setFormData({...formData, phone: e.target.value})} /></div>
                {type === 'job' && <div className="form-group"><label>Location</label><input type="text" onChange={e => setFormData({...formData, location: e.target.value})} /></div>}
              </div>

              {type === 'internship' && (
                <>
                  <div className="form-row">
                    <div className="form-group"><label>College *</label><input required type="text" onChange={e => setFormData({...formData, college: e.target.value})} /></div>
                    <div className="form-group"><label>Degree</label><input type="text" onChange={e => setFormData({...formData, degree: e.target.value})} /></div>
                  </div>
                  <div className="form-row">
                    <div className="form-group"><label>Branch *</label><input required type="text" onChange={e => setFormData({...formData, branch: e.target.value})} /></div>
                    <div className="form-group"><label>Current Year</label><input type="text" onChange={e => setFormData({...formData, currentYear: e.target.value})} /></div>
                  </div>
                </>
              )}

              {type === 'job' && (
                <div className="form-row">
                  <div className="form-group"><label>Highest Qualification</label><input type="text" onChange={e => setFormData({...formData, qualification: e.target.value})} /></div>
                  <div className="form-group"><label>Experience (Years)</label><input type="text" onChange={e => setFormData({...formData, experience: e.target.value})} /></div>
                </div>
              )}

              <div className="form-group"><label>Skills</label><input type="text" placeholder="React, Node.js, Python..." onChange={e => setFormData({...formData, skills: e.target.value})} /></div>
              
              <div className="form-row">
                <div className="form-group"><label>LinkedIn URL</label><input type="url" onChange={e => setFormData({...formData, linkedin: e.target.value})} /></div>
                <div className="form-group"><label>GitHub URL</label><input type="url" onChange={e => setFormData({...formData, github: e.target.value})} /></div>
              </div>
              
              <div className="form-group"><label>Portfolio URL</label><input type="url" onChange={e => setFormData({...formData, portfolio: e.target.value})} /></div>

              {/* Note: File upload logic will go here. For now it's a URL or placeholder */}
              <div className="form-group"><label>Resume URL (Google Drive / DropBox) *</label><input required type="url" onChange={e => setFormData({...formData, resumeUrl: e.target.value})} /></div>

              <div className="form-group"><label>Cover Letter / Why Join Us?</label><textarea rows={3} onChange={e => setFormData({...formData, coverLetter: e.target.value})}></textarea></div>
              
              <button type="submit" disabled={submitting} className="btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                {submitting ? 'Submitting Application...' : 'Submit Application'}
              </button>
            </form>
          </div>
        )}

      </div>
      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.85);
          backdrop-filter: blur(10px);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.3s ease;
          padding: 20px;
        }
        .modal-content {
          background: #111;
          border: 1px solid rgba(214,177,106,0.2);
          border-radius: 20px;
          width: 100%;
          max-width: 600px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          padding: 40px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(214,177,106,0.1);
        }
        .close-btn {
          position: absolute;
          top: 20px; right: 20px;
          background: none; border: none;
          width: 48px !important;
          color: #888;
          cursor: pointer;
          transition: color 0.2s;
        }
        .close-btn:hover { color: #fff; }
        
        .loading-state, .success-state, .no-openings-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        
        .modal-content h2 {
          padding: 0 40px;
          color: #fff;
          font-size: 28px;
          margin-bottom: 15px;
          font-weight: 700;
        }
        .modal-content p {
          color: #888;
          line-height: 1.6;
          margin-bottom: 30px;
        }
        .notify-form {
          width: 100%;
          background: rgba(255,255,255,0.02);
          padding: 30px;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .notify-form h3 { color: #fff; margin-bottom: 5px; }
        .notify-form .sub-text { font-size: 13px; margin-bottom: 20px; }
        
        input, select, textarea {
          width: 100%;
          background: #000;
          border: 1px solid #333;
          color: #fff;
          padding: 12px 16px;
          border-radius: 8px;
          margin-bottom: 15px;
          font-family: inherit;
        }
        input:focus, select:focus, textarea:focus {
          outline: none;
          border-color: #D6B16A;
        }
        
        .btn-primary {
          background: #D6B16A;
          color: #08090b;
          border: none;
          padding: 14px 24px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }
        .btn-primary:hover {
          background: #E8CB91;
        }
        .btn-primary:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .form-row {
          display: flex;
          gap: 15px;
        }
        .form-row .form-group { flex: 1; }
        .form-group label {
          display: block;
          color: #aaa;
          font-size: 13px;
          margin-bottom: 6px;
        }

        .spinner {
          width: 40px; height: 40px;
          border: 3px solid rgba(214,177,106,0.2);
          border-top-color: #D6B16A;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-bottom: 20px;
        }

        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        
        @media (max-width: 600px) {
          .form-row { flex-direction: column; gap: 0; }
          .modal-content { padding: 30px 20px; }
        }
      `}</style>
    </div>
  )
}

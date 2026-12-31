"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { X } from 'lucide-react'
import s from '../learning.module.css'

export function ApplyButton({ type, itemId, isLoggedIn }: { type: 'Internships' | 'Courses' | 'Workshops', itemId: string, isLoggedIn: boolean }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleInitialClick = () => {
    if (!isLoggedIn) {
      router.push(`/portal/login?next=/learning/${type.toLowerCase()}`)
      return
    }
    setShowModal(true)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg('')
    const formData = new FormData(e.currentTarget)
    formData.append('type', type)
    formData.append('itemId', itemId)
    
    // If it's an internship, we have a file upload. 
    // We upload the file to /api/upload first to get the URL
    const file = formData.get('resume') as File
    if (type === 'Internships' && file && file.size > 0) {
      if (file.size > 5 * 1024 * 1024) {
        setErrorMsg('Resume file size must be less than 5MB')
        setLoading(false)
        return
      }
      
      const uploadData = new FormData()
      uploadData.append('file', file)
      uploadData.append('folder', 'resumes')
      
      const uploadRes = await fetch('/api/upload', { method: 'POST', body: uploadData })
      if (!uploadRes.ok) {
        setErrorMsg('Failed to upload resume')
        setLoading(false)
        return
      }
      const { url } = await uploadRes.json()
      formData.set('resumeUrl', url)
      formData.delete('resume')
    }

    const res = await fetch('/api/learning/apply', {
      method: 'POST',
      body: formData
    })
    
    if (res.ok) {
      alert('Application submitted successfully! Check your dashboard for updates.')
      setShowModal(false)
      router.push('/portal')
    } else {
      const error = await res.json()
      setErrorMsg(error.message || 'Failed to submit application. You might have already applied.')
    }
    setLoading(false)
  }

  return (
    <>
      <button type="button" onClick={handleInitialClick} className={s.apply}>
        {isLoggedIn ? 'Apply Now' : 'Log in to Apply'}
      </button>

      {showModal && (
        <div className={s.overlay}>
          <div className={s.dialog} role="dialog" aria-modal="true" aria-label={`Apply for ${type}`}>
            <div className={s.dialogHead}>
              <h3>Apply for {type}</h3>
              <button type="button" onClick={() => setShowModal(false)} className={s.close} aria-label="Close">
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>
            
            {errorMsg && <div className={s.error} role="alert">{errorMsg}</div>}
            
            <form onSubmit={handleSubmit} className={s.form}>
              <input type="text" name="fullName" placeholder="Full Name" required />
              <input type="email" name="email" placeholder="Email Address" required />
              <input type="tel" name="phone" placeholder="Phone Number" required />
              
              {(type === 'Internships' || type === 'Courses') && (
                <input type="text" name="college" placeholder="College / University" required />
              )}
              
              {type === 'Internships' && (
                <>
                  <input type="text" name="branch" placeholder="Branch / Department" required />
                  <input type="text" name="year" placeholder="Year of Study" required />
                  <input type="text" name="skills" placeholder="Top Skills (comma separated)" required />
                  <input type="url" name="linkedin" placeholder="LinkedIn URL" />
                  <input type="url" name="github" placeholder="GitHub URL" />
                  <div>
                    <label>Resume (PDF/DOCX, Max 5MB)</label>
                    <input type="file" name="resume" accept=".pdf,.doc,.docx" required />
                  </div>
                  <textarea name="coverLetter" placeholder="Cover Letter (Optional)" rows={3}></textarea>
                </>
              )}

              {type === 'Courses' && (
                <>
                  <input type="text" name="qualification" placeholder="Highest Qualification" required />
                  <input type="url" name="linkedin" placeholder="LinkedIn URL (Optional)" />
                </>
              )}

              {type === 'Workshops' && (
                <>
                  <input type="text" name="organization" placeholder="Organization (Optional)" />
                  <input type="text" name="college" placeholder="College (Optional)" />
                  <input type="url" name="linkedin" placeholder="LinkedIn URL (Optional)" />
                </>
              )}

              <button 
                type="submit" 
                disabled={loading}
                className={s.submit}
              >
                {loading ? 'Submitting Application...' : 'Submit Application'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

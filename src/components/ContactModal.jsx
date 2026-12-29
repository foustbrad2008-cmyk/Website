import { useState, useEffect } from 'react'
import './ContactModal.css'

const SERVICE_OPTIONS = [
  'Portrait Session',
  'Sports Event Coverage',
  'Cinematic Highlight Film',
  'Commercial / Brand',
  'Drone Aerial Footage',
  'Same-Day Edited Reel',
  'Other / Custom Quote',
]

export default function ContactModal({ open, onClose, preselect }) {
  const [form, setForm] = useState({ name: '', email: '', address: '', services: [], message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      if (preselect) {
        setForm(f => ({ ...f, services: f.services.includes(preselect) ? f.services : [...f.services, preselect] }))
      }
      const onKey = (e) => { if (e.key === 'Escape') onClose() }
      window.addEventListener('keydown', onKey)
      return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open, preselect])

  const toggle = (svc) =>
    setForm(f => ({
      ...f,
      services: f.services.includes(svc) ? f.services.filter(s => s !== svc) : [...f.services, svc],
    }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    if (!emailOk) { setStatus('invalid-email'); return }
    setStatus('sending')

    // On localhost Netlify forms aren't available — skip the POST and show success
    if (import.meta.env.DEV) {
      setStatus('success')
      setTimeout(() => { setStatus('idle'); setForm({ name: '', email: '', address: '', services: [], message: '' }); onClose() }, 2800)
      return
    }

    try {
      const body = new URLSearchParams({
        'form-name': 'contact',
        name: form.name,
        email: form.email,
        address: form.address,
        services: form.services.join(', '),
        message: form.message,
      })
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })
      if (res.ok) {
        setStatus('success')
        setTimeout(() => { setStatus('idle'); setForm({ name: '', email: '', address: '', services: [], message: '' }); onClose() }, 2800)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (!open) return null

  return (
    <div className="cmodal-bg" onClick={onClose}>
      <div className="cmodal" onClick={e => e.stopPropagation()}>
        <button className="cmodal__close" onClick={onClose} aria-label="Close">&#10005;</button>

        {status === 'success' ? (
          <div className="cmodal__success">
            <div className="cmodal__success-icon">✓</div>
            <h3>Message Sent!</h3>
            <p>Thanks! I'll be in touch within 24 hours.</p>
          </div>
        ) : (
          <>
            <div className="cmodal__header">
              <p className="cmodal__eyebrow">Let's Work Together</p>
              <h2 className="cmodal__title">Get in Touch</h2>
            </div>

            <form className="cmodal__form" onSubmit={handleSubmit}>
              <div className="cmodal__row">
                <div className="cmodal__field">
                  <label>Name *</label>
                  <input
                    type="text" required placeholder="Your full name"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  />
                </div>
                <div className="cmodal__field">
                  <label>Email *</label>
                  <input
                    type="email" required placeholder="your@email.com"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  />
                </div>
              </div>

              <div className="cmodal__field">
                <label>Address / Location</label>
                <input
                  type="text" placeholder="City, State or event location"
                  value={form.address}
                  onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                />
              </div>

              <div className="cmodal__field">
                <label>Services I'm Interested In</label>
                <div className="cmodal__chips">
                  {SERVICE_OPTIONS.map(svc => (
                    <button
                      key={svc} type="button"
                      className={`cmodal__chip${form.services.includes(svc) ? ' cmodal__chip--on' : ''}`}
                      onClick={() => toggle(svc)}
                    >
                      {svc}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cmodal__field">
                <label>Anything else?</label>
                <textarea
                  rows={3} placeholder="Tell me about your event, timeline, or any questions…"
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                />
              </div>

              <p className="cmodal__privacy-note">
                Your information is used only to respond to your inquiry. See our{' '}
                <button className="cmodal__privacy-link" type="button" onClick={() => window.__openLegal?.('privacy')}>Privacy Policy</button>.
              </p>

              {status === 'invalid-email' && (
                <p className="cmodal__error">Please enter a valid email address (e.g. you@example.com).</p>
              )}
              {status === 'error' && (
                <p className="cmodal__error">Something went wrong — please try again or email Brad directly.</p>
              )}

              <button type="submit" className="cmodal__submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

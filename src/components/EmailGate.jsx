import { useState, useEffect } from 'react'
import './EmailGate.css'

const STORAGE_KEY = 'brad_visitor'
const SKIP_HOURS  = 24

function generatePromo() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  return 'BRAD-' + Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
}

function shouldShow() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return true
    const data = JSON.parse(raw)
    if (data.submitted) return false   // already submitted — never show again
    if (data.skipped) {
      const hoursSince = (Date.now() - data.ts) / 1000 / 3600
      return hoursSince >= SKIP_HOURS  // show again after 24 hours
    }
  } catch {}
  return true
}

export default function EmailGate() {
  const [visible, setVisible] = useState(false)
  const [name,    setName]    = useState('')
  const [email,   setEmail]   = useState('')
  const [status,  setStatus]  = useState('idle') // idle | submitting | success | error

  useEffect(() => {
    if (shouldShow()) setVisible(true)
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    if (!emailOk) return
    setStatus('submitting')

    const promoCode = generatePromo()

    // On localhost skip the real send and just show success
    if (import.meta.env.DEV) {
      console.log('DEV: promo would be', promoCode, 'for', email)
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ submitted: true, email, promo: promoCode, ts: Date.now() }))
      setStatus('success')
      setTimeout(() => setVisible(false), 3000)
      return
    }

    try {
      const res = await fetch('/api/send-promo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, promoCode }),
      })
      if (res.ok) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ submitted: true, email, promo: promoCode, ts: Date.now() }))
        setStatus('success')
        setTimeout(() => setVisible(false), 3000)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const handleSkip = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ skipped: true, ts: Date.now() }))
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className={`gate${status === 'success' ? ' gate--out' : ''}`}>
      <div className="gate__box">

        <div className="gate__logo">
          <span className="gate__logo-b">B-Rad</span>
          <span className="gate__logo-p">Productions</span>
        </div>

        {status === 'success' ? (
          <div className="gate__success">
            <div className="gate__success-icon">✓</div>
            <h3>Check your inbox!</h3>
            <p>Your promo code is on its way. See you inside 📸</p>
          </div>
        ) : (
          <>
            <div className="gate__promo-badge">🎉 Exclusive Offer</div>
            <h2 className="gate__title">Get 10% Off<br />Your First Session</h2>
            <p className="gate__sub">
              Drop your email and I'll send you a promo code right now — good for any photography or video package.
            </p>

            <form className="gate__form" onSubmit={handleSubmit}>
              <input
                className="gate__input"
                type="text"
                placeholder="Your name (optional)"
                value={name}
                onChange={e => setName(e.target.value)}
                autoComplete="name"
              />
              <input
                className="gate__input"
                type="email"
                placeholder="Your email address *"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
              {status === 'error' && (
                <p className="gate__error">Something went wrong — try again or skip for now.</p>
              )}
              <button
                className="gate__btn"
                type="submit"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Sending your code…' : 'Send My Promo Code →'}
              </button>
            </form>

            <p className="gate__fine">
              By submitting you confirm you are 18+ and agree to receive one promotional email.
              No spam. Unsubscribe anytime by emailing brad@b-radproductions.com.
              See our <button className="gate__policy-link" onClick={() => window.__openLegal?.('privacy')}>Privacy Policy</button>.
            </p>
            <button className="gate__skip" onClick={handleSkip}>
              Skip for now
            </button>
          </>
        )}
      </div>
    </div>
  )
}

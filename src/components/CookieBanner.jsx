import { useState, useEffect } from 'react'
import './CookieBanner.css'

const KEY = 'brad_cookie_consent'

function loadClarity() {
  if (window._clarityLoaded) return
  window._clarityLoaded = true;
  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window,document,'clarity','script','yw8xzcayhb');
}

export function getConsent() {
  try { return localStorage.getItem(KEY) } catch { return null }
}

export default function CookieBanner({ onOpenCookiePolicy }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = getConsent()
    if (!consent) {
      setVisible(true)
    } else if (consent === 'accepted') {
      loadClarity()
    }
  }, [])

  const accept = () => {
    localStorage.setItem(KEY, 'accepted')
    loadClarity()
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem(KEY, 'declined')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="cookie-banner" role="dialog" aria-label="Cookie consent">
      <div className="cookie-banner__inner">
        <p className="cookie-banner__text">
          We use cookies to analyze site traffic with Microsoft Clarity.
          Essential cookies (remembering your preferences) are always active.{' '}
          <button className="cookie-banner__link" onClick={onOpenCookiePolicy}>
            Cookie Policy
          </button>
        </p>
        <div className="cookie-banner__actions">
          <button className="cookie-banner__decline" onClick={decline}>
            Decline
          </button>
          <button className="cookie-banner__accept" onClick={accept}>
            Accept Analytics
          </button>
        </div>
      </div>
    </div>
  )
}

import './Footer.css'
import Logo from './Logo'

const socialLinks = [
  {
    name: 'Instagram',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.35 6.35 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9.41a8.16 8.16 0 0 0 4.77 1.52V7.48a4.85 4.85 0 0 1-1-.79z" />
      </svg>
    ),
  },
]

const navLinks = [
  { label: 'Portfolio',    href: '#portfolio' },
  { label: 'About',       href: '#about' },
  { label: 'Services',    href: '#services' },
]

export default function Footer({ onContact, onLegal }) {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container footer__inner">

          <div className="footer__brand">
            <a href="#" className="footer__logo" aria-label="B-Rad Productions home">
              <Logo size="md" />
            </a>
            <p className="footer__brand-desc">
              Professional photography &amp; videography.<br />
              Capturing life's best moments.
            </p>
            <address className="footer__address">
              B-Rad Productions<br />
              Georgia, USA<br />
              <a href="mailto:brad@b-radproductions.com">brad@b-radproductions.com</a>
            </address>
            <div className="footer__socials">
              {socialLinks.map(s => (
                <a key={s.name} href={s.href} className="footer__social" aria-label={s.name}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Navigation</h4>
            <ul className="footer__links">
              {navLinks.map(l => (
                <li key={l.label}>
                  <a href={l.href} className="footer__link">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <ul className="footer__contact-list">
              <li>
                <button className="footer__contact-btn" onClick={() => onContact?.()}>
                  Get in Touch →
                </button>
              </li>
              <li>
                <a href="mailto:brad@b-radproductions.com" className="footer__link">
                  brad@b-radproductions.com
                </a>
              </li>
              <li className="footer__contact-text">Available Mon–Sat, 9am–7pm ET</li>
              <li className="footer__contact-text">Response within 24 hours</li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Legal</h4>
            <ul className="footer__links">
              <li><button className="footer__legal-btn" onClick={() => onLegal?.('privacy')}>Privacy Policy</button></li>
              <li><button className="footer__legal-btn" onClick={() => onLegal?.('terms')}>Terms of Service</button></li>
              <li><button className="footer__legal-btn" onClick={() => onLegal?.('refund')}>Refund Policy</button></li>
              <li><button className="footer__legal-btn" onClick={() => onLegal?.('cookies')}>Cookie Policy</button></li>
              <li>
                <button className="footer__legal-btn" onClick={() => {
                  localStorage.removeItem('brad_cookie_consent')
                  window.location.reload()
                }}>
                  Cookie Settings
                </button>
              </li>
              <li>
                <a href="mailto:brad@b-radproductions.com?subject=Data%20Deletion%20Request" className="footer__link">
                  Data Deletion Request
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} B-Rad Productions. All rights reserved.
            All photographs and videos are property of Brad Foust.
          </p>
          <p className="footer__sub">
            Fonts: Google Fonts (SIL Open Font License). Photos: &copy; Brad Foust, all rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

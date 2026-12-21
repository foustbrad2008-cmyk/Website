import { useState, useEffect } from 'react'
import './Navbar.css'
import Logo from './Logo'

const links = [
  { label: 'Collections', href: '#portfolio' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Style', href: '#style' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
]

export default function Navbar({ onContact }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#" className="navbar__logo" onClick={closeMenu}>
          <Logo size="md" />
        </a>

        <nav className={`navbar__nav${menuOpen ? ' navbar__nav--open' : ''}`}>
          {links.map(({ label, href }) => (
            <a key={label} href={href} className="navbar__link" onClick={closeMenu}>
              {label}
            </a>
          ))}
          <button className="navbar__cta" onClick={() => { closeMenu(); onContact?.() }}>
            Book Now
          </button>
        </nav>

        <button
          className={`navbar__burger${menuOpen ? ' navbar__burger--open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}

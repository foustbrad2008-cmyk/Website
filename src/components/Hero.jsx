import { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const parallaxRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${window.scrollY * 0.35}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="hero" id="home">
      <div className="hero__bg" ref={parallaxRef}>
        <img className="hero__bg-photo" src="/hero-bg.jpg" alt="" aria-hidden="true" />
        <div className="hero__bg-overlay" />
      </div>

      <div className="hero__content">
        <p className="hero__sub">Photography &amp; Cinematography</p>

        <h1 className="hero__title">
          <span className="hero__title-b">B-Rad</span>
          <span className="hero__title-rule" />
          <span className="hero__title-main">Productions</span>
        </h1>

        <p className="hero__tagline">
          Every frame tells a story. <em>Let's make yours last forever.</em>
        </p>

        <div className="hero__actions">
          <a href="#portfolio" className="hero__btn hero__btn--primary">View Portfolio</a>
          <a href="#services" className="hero__btn hero__btn--ghost">Book a Session</a>
        </div>
      </div>

      <div className="hero__footer">
        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-num">25+</span>
            <span className="hero__stat-label">Sessions</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-num">4+</span>
            <span className="hero__stat-label">Yrs in A/V</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-num">100%</span>
            <span className="hero__stat-label">Satisfaction</span>
          </div>
        </div>

        <a href="#portfolio" className="hero__scroll-cue" aria-label="Scroll down">
          <span className="hero__scroll-line" />
          <span className="hero__scroll-text">Scroll</span>
        </a>
      </div>
    </section>
  )
}

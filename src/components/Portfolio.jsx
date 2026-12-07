import { useState, useEffect } from 'react'
import './Portfolio.css'

// Top-level categories
const categories = [
  {
    id: 'sports',
    icon: '🏆',
    label: 'Sports',
    desc: 'Game coverage across multiple sports',
    sports: [
      { id: 'Football',   icon: '🏈', label: 'Football',   color: '#c9813a' },
      { id: 'Basketball', icon: '🏀', label: 'Basketball', color: '#c9a96e' },
      { id: 'Baseball',   icon: '⚾', label: 'Baseball',   color: '#4a8fc9' },
      { id: 'Track',      icon: '🏃', label: 'Track',      color: '#5a9e5a' },
      { id: 'Lacrosse',   icon: '🥍', label: 'Lacrosse',   color: '#9e5a9e' },
    ],
  },
  {
    id: 'scenic',
    icon: '🌄',
    label: 'Scenic',
    desc: 'Landscapes, golden hour & nature',
    sports: [],
  },
  {
    id: 'portraits',
    icon: '👤',
    label: 'Portraits',
    desc: 'Athletes & individual sessions',
    sports: [],
  },
]

const items = [
  // Football
  { id: 1,  category: 'Football',   src: '/portfolio/football/1J0A0491.jpg',       span: 'wide' },
  { id: 2,  category: 'Football',   src: '/portfolio/football/1J0A0254.jpg',       span: 'normal' },
  { id: 3,  category: 'Football',   src: '/portfolio/football/1J0A1411.jpg',       span: 'tall' },
  { id: 4,  category: 'Football',   src: '/portfolio/football/1J0A1071-Edit.jpg',  span: 'normal' },
  { id: 5,  category: 'Football',   src: '/portfolio/football/1J0A0534.jpg',       span: 'normal' },
  { id: 6,  category: 'Football',   src: '/portfolio/football/1J0A0442.jpg',       span: 'wide' },
  { id: 7,  category: 'Football',   src: '/portfolio/football/1J0A0661-Edit.jpg',  span: 'normal' },
  { id: 8,  category: 'Football',   src: '/portfolio/football/1J0A0975.jpg',       span: 'normal' },
  { id: 9,  category: 'Football',   src: '/portfolio/football/1J0A0977.jpg',       span: 'normal' },
  { id: 10, category: 'Football',   src: '/portfolio/football/1J0A0136_1.jpg',     span: 'normal' },
  { id: 11, category: 'Football',   src: '/portfolio/football/1J0A0805.jpg',       span: 'normal' },
  { id: 12, category: 'Football',   src: '/portfolio/football/1J0A0226.jpg',       span: 'normal' },
  { id: 13, category: 'Football',   src: '/portfolio/football/1J0A1496.jpg',       span: 'normal' },
  { id: 14, category: 'Football',   src: '/portfolio/football/1J0A0428.jpg',       span: 'normal' },
  { id: 15, category: 'Football',   src: '/portfolio/football/1J0A0259.jpg',       span: 'normal' },
  { id: 46, category: 'Football',   src: '/portfolio/favorites/1J0A6686.jpg',      span: 'wide' },

  // Basketball
  { id: 16, category: 'Basketball', src: '/portfolio/basketball/283A0946.jpg',           span: 'wide' },
  { id: 17, category: 'Basketball', src: '/portfolio/basketball/283A1324.jpg',           span: 'normal' },
  { id: 18, category: 'Basketball', src: '/portfolio/basketball/1J0A0343.jpg',           span: 'tall' },
  { id: 19, category: 'Basketball', src: '/portfolio/basketball/283A1221.jpg',           span: 'normal' },
  { id: 20, category: 'Basketball', src: '/portfolio/basketball/283A1173.jpg',           span: 'normal' },
  { id: 21, category: 'Basketball', src: '/portfolio/basketball/283A1302.jpg',           span: 'normal' },
  { id: 22, category: 'Basketball', src: '/portfolio/basketball/DSC00112.jpg',           span: 'wide' },
  { id: 23, category: 'Basketball', src: '/portfolio/basketball/DSC00021.jpg',           span: 'normal' },
  { id: 24, category: 'Basketball', src: '/portfolio/basketball/DSC00227-Edit-Edit.jpg', span: 'normal' },
  { id: 25, category: 'Basketball', src: '/portfolio/basketball/DSC00102-Edit.jpg',      span: 'normal' },
  { id: 26, category: 'Basketball', src: '/portfolio/basketball/DSC00092-Edit.jpg',      span: 'normal' },

  // Baseball
  { id: 27, category: 'Baseball',   src: '/portfolio/baseball/DSC04601.jpg',   span: 'wide' },
  { id: 28, category: 'Baseball',   src: '/portfolio/baseball/DSC09331.jpg',   span: 'normal' },
  { id: 29, category: 'Baseball',   src: '/portfolio/baseball/DSC03780.jpg',   span: 'tall' },
  { id: 30, category: 'Baseball',   src: '/portfolio/baseball/DSC04571.jpg',   span: 'normal' },
  { id: 31, category: 'Baseball',   src: '/portfolio/baseball/DSC03592.jpg',   span: 'normal' },
  { id: 32, category: 'Baseball',   src: '/portfolio/baseball/DSC08772.jpg',   span: 'normal' },
  { id: 33, category: 'Baseball',   src: '/portfolio/baseball/DSC06855.jpg',   span: 'wide' },
  { id: 34, category: 'Baseball',   src: '/portfolio/baseball/DSC07020.jpg',   span: 'normal' },
  { id: 35, category: 'Baseball',   src: '/portfolio/baseball/DSC03709.jpg',   span: 'normal' },
  { id: 36, category: 'Baseball',   src: '/portfolio/baseball/DSC09396.jpg',   span: 'normal' },
  { id: 37, category: 'Baseball',   src: '/portfolio/baseball/DSC09188.jpg',   span: 'normal' },
  { id: 38, category: 'Baseball',   src: '/portfolio/baseball/DSC09572.jpg',   span: 'normal' },
  { id: 39, category: 'Baseball',   src: '/portfolio/baseball/DSC06912.jpg',   span: 'normal' },
  { id: 40, category: 'Baseball',   src: '/portfolio/baseball/DSC07011.jpg',   span: 'normal' },
  { id: 41, category: 'Baseball',   src: '/portfolio/baseball/DSC03302.jpg',   span: 'normal' },
  { id: 42, category: 'Baseball',   src: '/portfolio/baseball/DSC07114_1.jpg', span: 'normal' },
  { id: 43, category: 'Baseball',   src: '/portfolio/baseball/DSC07062.jpg',   span: 'normal' },
  { id: 44, category: 'Baseball',   src: '/portfolio/baseball/DSC03171.jpg',   span: 'normal' },
  { id: 45, category: 'Baseball',   src: '/portfolio/baseball/DSC06797.jpg',   span: 'normal' },
  { id: 47, category: 'Baseball',   src: '/portfolio/favorites/DSC06827.jpg',  span: 'normal' },
  { id: 48, category: 'Baseball',   src: '/portfolio/favorites/DSC07024.jpg',  span: 'normal' },
]

// view: 'collections' | 'sports' | 'album'
export default function Portfolio() {
  const [view, setView]           = useState('collections')
  const [activeSport, setActiveSport] = useState(null)
  const [lightbox, setLightbox]   = useState(null)

  // Scroll to top of section on view change
  useEffect(() => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [view, activeSport])

  const albumItems = activeSport ? items.filter(i => i.category === activeSport.id) : []
  const sportsMeta = categories[0].sports

  const openAlbum = (sport) => {
    setActiveSport(sport)
    setView('album')
  }

  // ── Collections landing ──────────────────────────────────────────────────
  if (view === 'collections') {
    return (
      <section className="portfolio" id="portfolio">
        <div className="container">
          <div className="portfolio__header">
            <p className="section-label">Our Work</p>
            <h2 className="section-title">Collections</h2>
            <p className="section-subtitle">
              Browse work by category — select a collection to explore.
            </p>
          </div>

          <div className="col-grid">
            {categories.map(cat => {
              const total = cat.sports.length
                ? items.filter(i => cat.sports.some(s => s.id === i.category)).length
                : 0
              return (
                <button
                  key={cat.id}
                  className={`col-card${cat.sports.length ? ' col-card--has-sports' : ''}`}
                  onClick={() => cat.sports.length ? setView('sports') : null}
                  disabled={!cat.sports.length}
                >
                  <span className="col-card__icon">{cat.icon}</span>
                  <span className="col-card__label">{cat.label}</span>
                  <span className="col-card__desc">{cat.desc}</span>
                  {total > 0 && <span className="col-card__count">{total} shots</span>}
                  {!cat.sports.length && <span className="col-card__soon">Coming Soon</span>}
                  {cat.sports.length > 0 && (
                    <span className="col-card__arrow">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </section>
    )
  }

  // ── Sports dropdown ──────────────────────────────────────────────────────
  if (view === 'sports') {
    return (
      <section className="portfolio" id="portfolio">
        <div className="container">
          <div className="portfolio__nav">
            <button className="portfolio__back" onClick={() => setView('collections')}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <path d="M15 18l-6-6 6-6" />
              </svg>
              Collections
            </button>
            <span className="portfolio__nav-sep">/</span>
            <span className="portfolio__nav-current">Sports</span>
          </div>

          <div className="portfolio__header">
            <p className="section-label">Sports</p>
            <h2 className="section-title">Select a Sport</h2>
            <p className="section-subtitle">Choose a sport below to open its photo album.</p>
          </div>

          <div className="sport-list">
            {sportsMeta.map(sport => {
              const count = items.filter(i => i.category === sport.id).length
              return (
                <button
                  key={sport.id}
                  className={`sport-row${!count ? ' sport-row--empty' : ''}`}
                  style={{ '--sport-color': sport.color }}
                  onClick={() => count && openAlbum(sport)}
                  disabled={!count}
                >
                  <span className="sport-row__icon">{sport.icon}</span>
                  <div className="sport-row__info">
                    <span className="sport-row__label">{sport.label}</span>
                    <span className="sport-row__count">
                      {count ? `${count} photos` : 'Coming soon'}
                    </span>
                  </div>
                  {count > 0 && (
                    <span className="sport-row__arrow">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </section>
    )
  }

  // ── Album view ───────────────────────────────────────────────────────────
  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        <div className="portfolio__nav">
          <button className="portfolio__back" onClick={() => setView('collections')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Collections
          </button>
          <span className="portfolio__nav-sep">/</span>
          <button className="portfolio__back" onClick={() => setView('sports')}>Sports</button>
          <span className="portfolio__nav-sep">/</span>
          <span className="portfolio__nav-current">{activeSport?.label}</span>
        </div>

        <div className="portfolio__header">
          <p className="section-label">{albumItems.length} Photos</p>
          <h2 className="section-title">
            <span className="portfolio__album-icon">{activeSport?.icon}</span>
            {activeSport?.label}
          </h2>
        </div>

        <div className="portfolio__grid">
          {albumItems.map(item => (
            <div
              key={item.id}
              className={`portfolio__item portfolio__item--${item.span}`}
              onClick={() => setLightbox(item)}
            >
              <img src={item.src} alt={activeSport?.label} loading="lazy" />
              <div className="portfolio__item-overlay">
                <div className="portfolio__item-info">
                  <span className="portfolio__item-category">{activeSport?.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="lightbox__close" aria-label="Close">&#10005;</button>
          <div className="lightbox__inner" onClick={e => e.stopPropagation()}>
            <img src={lightbox.src} alt={activeSport?.label} />
            <div className="lightbox__caption">
              <span>{activeSport?.label}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

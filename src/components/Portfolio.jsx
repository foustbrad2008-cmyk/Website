import { useState } from 'react'
import './Portfolio.css'

// Top-level categories
const categories = [
  {
    id: 'sports',
    icon: '🏆',
    label: 'Sports',
    desc: 'Game coverage across multiple sports',
    folders: [
      { id: 'Football',   icon: '🏈', label: 'Football',   color: '#c9813a', videos: [
        { type: 'youtube', id: 'NFrHuwgwjWI', title: 'Centennial vs Riverwood 2026' },
      ]},
      { id: 'Basketball', icon: '🏀', label: 'Basketball', color: '#c9a96e', videos: [] },
      { id: 'Baseball',   icon: '⚾', label: 'Baseball',   color: '#4a8fc9', videos: [] },
      { id: 'Track',      icon: '🏃', label: 'Track',      color: '#5a9e5a', videos: [] },
      { id: 'Lacrosse',   icon: '🥍', label: 'Lacrosse',   color: '#9e5a9e', videos: [] },
    ],
  },
  {
    id: 'scenic',
    icon: '🌄',
    label: 'Scenic Shots',
    desc: 'Landscapes, golden hour & nature',
    folders: [],
  },
  {
    id: 'portraits',
    icon: '👤',
    label: 'Portraits',
    desc: 'Athletes & individual sessions',
    folders: [],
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
  { id: 14, category: 'Football',   src: '/portfolio/football/1J0A0428.jpg',       span: 'normal' },
  { id: 15, category: 'Football',   src: '/portfolio/football/1J0A0259.jpg',       span: 'normal' },

  // Basketball
  { id: 16, category: 'Basketball', src: '/portfolio/basketball/283A0946.jpg',           span: 'wide' },
  { id: 17, category: 'Basketball', src: '/portfolio/basketball/283A1324.jpg',           span: 'normal' },
  { id: 19, category: 'Basketball', src: '/portfolio/basketball/283A1221.jpg',           span: 'normal' },
  { id: 20, category: 'Basketball', src: '/portfolio/basketball/283A1173.jpg',           span: 'normal' },
  { id: 21, category: 'Basketball', src: '/portfolio/basketball/283A1302.jpg',           span: 'normal' },
  { id: 22, category: 'Basketball', src: '/portfolio/basketball/DSC00112.jpg',           span: 'wide' },
  { id: 23, category: 'Basketball', src: '/portfolio/basketball/DSC00021.jpg',           span: 'normal' },
  { id: 24, category: 'Basketball', src: '/portfolio/basketball/DSC00227-Edit-Edit.jpg', span: 'normal' },
  { id: 25, category: 'Basketball', src: '/portfolio/basketball/DSC00102-Edit.jpg',      span: 'normal' },
  { id: 26, category: 'Basketball', src: '/portfolio/basketball/DSC00092-Edit.jpg',      span: 'normal' },

  // Baseball
  { id: 27,  category: 'Baseball', src: '/portfolio/baseball/DSC03171.jpg',  span: 'normal' },
  { id: 28,  category: 'Baseball', src: '/portfolio/baseball/DSC03177.jpg',  span: 'normal' },
  { id: 29,  category: 'Baseball', src: '/portfolio/baseball/DSC03302.jpg',  span: 'normal' },
  { id: 30,  category: 'Baseball', src: '/portfolio/baseball/DSC03394.jpg',  span: 'normal' },
  { id: 31,  category: 'Baseball', src: '/portfolio/baseball/DSC03592.jpg',  span: 'normal' },
  { id: 32,  category: 'Baseball', src: '/portfolio/baseball/DSC03709.jpg',  span: 'normal' },
  { id: 33,  category: 'Baseball', src: '/portfolio/baseball/DSC03780.jpg',  span: 'tall'   },
  { id: 34,  category: 'Baseball', src: '/portfolio/baseball/DSC03846.jpg',  span: 'normal' },
  { id: 35,  category: 'Baseball', src: '/portfolio/baseball/DSC03862.jpg',  span: 'normal' },
  { id: 36,  category: 'Baseball', src: '/portfolio/baseball/DSC03952.jpg',  span: 'normal' },
  { id: 37,  category: 'Baseball', src: '/portfolio/baseball/DSC04571.jpg',  span: 'normal' },
  { id: 38,  category: 'Baseball', src: '/portfolio/baseball/DSC04601.jpg',  span: 'wide'   },
  { id: 39,  category: 'Baseball', src: '/portfolio/baseball/DSC06643.jpg',  span: 'normal' },
  { id: 40,  category: 'Baseball', src: '/portfolio/baseball/DSC06718.jpg',  span: 'normal' },
  { id: 41,  category: 'Baseball', src: '/portfolio/baseball/DSC06741.jpg',  span: 'normal' },
  { id: 42,  category: 'Baseball', src: '/portfolio/baseball/DSC06745.jpg',  span: 'normal' },
  { id: 43,  category: 'Baseball', src: '/portfolio/baseball/DSC06746.jpg',  span: 'normal' },
  { id: 44,  category: 'Baseball', src: '/portfolio/baseball/DSC06755.jpg',  span: 'normal' },
  { id: 45,  category: 'Baseball', src: '/portfolio/baseball/DSC06762.jpg',  span: 'normal' },
  { id: 46,  category: 'Baseball', src: '/portfolio/baseball/DSC06771.jpg',  span: 'normal' },
  { id: 47,  category: 'Baseball', src: '/portfolio/baseball/DSC06789.jpg',  span: 'normal' },
  { id: 48,  category: 'Baseball', src: '/portfolio/baseball/DSC06793.jpg',  span: 'normal' },
  { id: 49,  category: 'Baseball', src: '/portfolio/baseball/DSC06797.jpg',  span: 'normal' },
  { id: 50,  category: 'Baseball', src: '/portfolio/baseball/DSC06806.jpg',  span: 'normal' },
  { id: 51,  category: 'Baseball', src: '/portfolio/baseball/DSC06812.jpg',  span: 'normal' },
  { id: 52,  category: 'Baseball', src: '/portfolio/baseball/DSC06819.jpg',  span: 'normal' },
  { id: 53,  category: 'Baseball', src: '/portfolio/baseball/DSC06821.jpg',  span: 'normal' },
  { id: 54,  category: 'Baseball', src: '/portfolio/baseball/DSC06826.jpg',  span: 'normal' },
  { id: 55,  category: 'Baseball', src: '/portfolio/baseball/DSC06832.jpg',  span: 'normal' },
  { id: 56,  category: 'Baseball', src: '/portfolio/baseball/DSC06836.jpg',  span: 'normal' },
  { id: 57,  category: 'Baseball', src: '/portfolio/baseball/DSC06855.jpg',  span: 'wide'   },
  { id: 58,  category: 'Baseball', src: '/portfolio/baseball/DSC06875.jpg',  span: 'normal' },
  { id: 59,  category: 'Baseball', src: '/portfolio/baseball/DSC06877.jpg',  span: 'normal' },
  { id: 60,  category: 'Baseball', src: '/portfolio/baseball/DSC06884.jpg',  span: 'normal' },
  { id: 61,  category: 'Baseball', src: '/portfolio/baseball/DSC06901.jpg',  span: 'normal' },
  { id: 62,  category: 'Baseball', src: '/portfolio/baseball/DSC06903.jpg',  span: 'normal' },
  { id: 63,  category: 'Baseball', src: '/portfolio/baseball/DSC06906.jpg',  span: 'normal' },
  { id: 64,  category: 'Baseball', src: '/portfolio/baseball/DSC06912.jpg',  span: 'normal' },
  { id: 65,  category: 'Baseball', src: '/portfolio/baseball/DSC06925.jpg',  span: 'normal' },
  { id: 66,  category: 'Baseball', src: '/portfolio/baseball/DSC06929.jpg',  span: 'normal' },
  { id: 67,  category: 'Baseball', src: '/portfolio/baseball/DSC06930.jpg',  span: 'normal' },
  { id: 68,  category: 'Baseball', src: '/portfolio/baseball/DSC06931.jpg',  span: 'normal' },
  { id: 69,  category: 'Baseball', src: '/portfolio/baseball/DSC06935.jpg',  span: 'normal' },
  { id: 70,  category: 'Baseball', src: '/portfolio/baseball/DSC06937.jpg',  span: 'normal' },
  { id: 71,  category: 'Baseball', src: '/portfolio/baseball/DSC06941.jpg',  span: 'normal' },
  { id: 72,  category: 'Baseball', src: '/portfolio/baseball/DSC06973.jpg',  span: 'normal' },
  { id: 73,  category: 'Baseball', src: '/portfolio/baseball/DSC06978.jpg',  span: 'normal' },
  { id: 74,  category: 'Baseball', src: '/portfolio/baseball/DSC06983.jpg',  span: 'normal' },
  { id: 75,  category: 'Baseball', src: '/portfolio/baseball/DSC06994.jpg',  span: 'normal' },
  { id: 76,  category: 'Baseball', src: '/portfolio/baseball/DSC07000.jpg',  span: 'normal' },
  { id: 77,  category: 'Baseball', src: '/portfolio/baseball/DSC07003.jpg',  span: 'normal' },
  { id: 78,  category: 'Baseball', src: '/portfolio/baseball/DSC07004.jpg',  span: 'normal' },
  { id: 79,  category: 'Baseball', src: '/portfolio/baseball/DSC07011.jpg',  span: 'normal' },
  { id: 80,  category: 'Baseball', src: '/portfolio/baseball/DSC07012.jpg',  span: 'normal' },
  { id: 81,  category: 'Baseball', src: '/portfolio/baseball/DSC07020.jpg',  span: 'normal' },
  { id: 82,  category: 'Baseball', src: '/portfolio/baseball/DSC07050.jpg',  span: 'normal' },
  { id: 83,  category: 'Baseball', src: '/portfolio/baseball/DSC07055.jpg',  span: 'normal' },
  { id: 84,  category: 'Baseball', src: '/portfolio/baseball/DSC07058.jpg',  span: 'normal' },
  { id: 85,  category: 'Baseball', src: '/portfolio/baseball/DSC07060.jpg',  span: 'normal' },
  { id: 86,  category: 'Baseball', src: '/portfolio/baseball/DSC07061.jpg',  span: 'normal' },
  { id: 87,  category: 'Baseball', src: '/portfolio/baseball/DSC07062.jpg',  span: 'normal' },
  { id: 88,  category: 'Baseball', src: '/portfolio/baseball/DSC07064.jpg',  span: 'normal' },
  { id: 89,  category: 'Baseball', src: '/portfolio/baseball/DSC07074.jpg',  span: 'normal' },
  { id: 90,  category: 'Baseball', src: '/portfolio/baseball/DSC07079.jpg',  span: 'normal' },
  { id: 91,  category: 'Baseball', src: '/portfolio/baseball/DSC07081.jpg',  span: 'normal' },
  { id: 92,  category: 'Baseball', src: '/portfolio/baseball/DSC07082.jpg',  span: 'normal' },
  { id: 93,  category: 'Baseball', src: '/portfolio/baseball/DSC07089.jpg',  span: 'normal' },
  { id: 94,  category: 'Baseball', src: '/portfolio/baseball/DSC07093.jpg',  span: 'normal' },
  { id: 95,  category: 'Baseball', src: '/portfolio/baseball/DSC07095.jpg',  span: 'normal' },
  { id: 96,  category: 'Baseball', src: '/portfolio/baseball/DSC07101.jpg',  span: 'normal' },
  { id: 97,  category: 'Baseball', src: '/portfolio/baseball/DSC07114.jpg',  span: 'normal' },
  { id: 98,  category: 'Baseball', src: '/portfolio/baseball/DSC07114_1.jpg',span: 'normal' },
  { id: 99,  category: 'Baseball', src: '/portfolio/baseball/DSC07128.jpg',  span: 'normal' },
  { id: 100, category: 'Baseball', src: '/portfolio/baseball/DSC07132.jpg',  span: 'normal' },
  { id: 101, category: 'Baseball', src: '/portfolio/baseball/DSC07136.jpg',  span: 'normal' },
  { id: 102, category: 'Baseball', src: '/portfolio/baseball/DSC07159.jpg',  span: 'normal' },
  { id: 103, category: 'Baseball', src: '/portfolio/baseball/DSC07186.jpg',  span: 'normal' },
  { id: 104, category: 'Baseball', src: '/portfolio/baseball/DSC07249.jpg',  span: 'normal' },
  { id: 105, category: 'Baseball', src: '/portfolio/baseball/DSC07254.jpg',  span: 'normal' },
  { id: 106, category: 'Baseball', src: '/portfolio/baseball/DSC07377.jpg',  span: 'normal' },
  { id: 107, category: 'Baseball', src: '/portfolio/baseball/DSC07393.jpg',  span: 'normal' },
  { id: 108, category: 'Baseball', src: '/portfolio/baseball/DSC07403.jpg',  span: 'normal' },
  { id: 109, category: 'Baseball', src: '/portfolio/baseball/DSC07444.jpg',  span: 'normal' },
  { id: 110, category: 'Baseball', src: '/portfolio/baseball/DSC07468.jpg',  span: 'normal' },
  { id: 111, category: 'Baseball', src: '/portfolio/baseball/DSC07549.jpg',  span: 'normal' },
  { id: 112, category: 'Baseball', src: '/portfolio/baseball/DSC07552.jpg',  span: 'normal' },
  { id: 113, category: 'Baseball', src: '/portfolio/baseball/DSC08009.jpg',  span: 'normal' },
  { id: 114, category: 'Baseball', src: '/portfolio/baseball/DSC08322.jpg',  span: 'normal' },
  { id: 115, category: 'Baseball', src: '/portfolio/baseball/DSC08525.jpg',  span: 'normal' },
  { id: 116, category: 'Baseball', src: '/portfolio/baseball/DSC08552.jpg',  span: 'normal' },
  { id: 117, category: 'Baseball', src: '/portfolio/baseball/DSC08772.jpg',  span: 'normal' },
  { id: 118, category: 'Baseball', src: '/portfolio/baseball/DSC08812.jpg',  span: 'normal' },
  { id: 119, category: 'Baseball', src: '/portfolio/baseball/DSC08851.jpg',  span: 'normal' },
  { id: 120, category: 'Baseball', src: '/portfolio/baseball/DSC08971.jpg',  span: 'normal' },
  { id: 121, category: 'Baseball', src: '/portfolio/baseball/DSC09006.jpg',  span: 'normal' },
  { id: 122, category: 'Baseball', src: '/portfolio/baseball/DSC09024.jpg',  span: 'normal' },
  { id: 123, category: 'Baseball', src: '/portfolio/baseball/DSC09180.jpg',  span: 'normal' },
  { id: 124, category: 'Baseball', src: '/portfolio/baseball/DSC09188.jpg',  span: 'normal' },
  { id: 125, category: 'Baseball', src: '/portfolio/baseball/DSC09209.jpg',  span: 'normal' },
  { id: 126, category: 'Baseball', src: '/portfolio/baseball/DSC09236.jpg',  span: 'normal' },
  { id: 127, category: 'Baseball', src: '/portfolio/baseball/DSC09246.jpg',  span: 'normal' },
  { id: 128, category: 'Baseball', src: '/portfolio/baseball/DSC09289.jpg',  span: 'normal' },
  { id: 129, category: 'Baseball', src: '/portfolio/baseball/DSC09331.jpg',  span: 'normal' },
  { id: 130, category: 'Baseball', src: '/portfolio/baseball/DSC09375.jpg',  span: 'normal' },
  { id: 131, category: 'Baseball', src: '/portfolio/baseball/DSC09396.jpg',  span: 'normal' },
  { id: 132, category: 'Baseball', src: '/portfolio/baseball/DSC09423.jpg',  span: 'normal' },
  { id: 133, category: 'Baseball', src: '/portfolio/baseball/DSC09424.jpg',  span: 'normal' },
  { id: 134, category: 'Baseball', src: '/portfolio/baseball/DSC09471.jpg',  span: 'normal' },
  { id: 135, category: 'Baseball', src: '/portfolio/baseball/DSC09572.jpg',  span: 'normal' },
  { id: 136, category: 'Baseball', src: '/portfolio/baseball/DSC09573.jpg',  span: 'normal' },
  { id: 137, category: 'Baseball', src: '/portfolio/baseball/IMG_6040.jpg',  span: 'wide'   },
  { id: 47,  category: 'Baseball', src: '/portfolio/favorites/DSC06827.jpg', span: 'normal' },
]

// Flatten all folders + parent-level coming-soon categories into one list
const circleItems = [
  ...categories.flatMap(cat => cat.folders),
  { id: 'scenic',    icon: '🌄', label: 'Scenic Shots', color: '#7a9e7a', videos: [], comingSoon: true },
  { id: 'portraits', icon: '👤', label: 'Portraits',    color: '#9e7a9e', videos: [], comingSoon: true },
]

export default function Portfolio() {
  const [view, setView]               = useState('collections')
  const [activeSport, setActiveSport] = useState(null)
  const [lightbox, setLightbox]       = useState(null)

  const albumItems = activeSport ? items.filter(i => i.category === activeSport.id) : []

  const openAlbum = (folder) => {
    setActiveSport(folder)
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
            <p className="section-subtitle">Select a collection to explore.</p>
          </div>

          <div className="circles-grid">
            {circleItems.map(folder => {
              const count   = items.filter(i => i.category === folder.id).length
              const cover   = folder.cover || items.find(i => i.category === folder.id)?.src
              const isEmpty = !cover && !folder.comingSoon
              const disabled = folder.comingSoon || count === 0

              return (
                <button
                  key={folder.id}
                  className={`circle-card${disabled ? ' circle-card--soon' : ''}`}
                  onClick={() => !disabled && openAlbum(folder)}
                  disabled={disabled}
                >
                  <div className="circle-card__ring" style={{ '--sport-color': folder.color }}>
                    {cover ? (
                      <img src={cover} alt={folder.label} />
                    ) : (
                      <div className="circle-card__placeholder">
                        <span>{folder.icon}</span>
                      </div>
                    )}
                    {!disabled && (
                      <div className="circle-card__overlay">
                        <span className="circle-card__view">View</span>
                      </div>
                    )}
                  </div>
                  <span className="circle-card__label">{folder.label}</span>
                  <span className="circle-card__sub">
                    {disabled ? 'Coming Soon' : `${count} Photos${folder.videos?.length ? ` · ${folder.videos.length} Video` : ''}`}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>
    )
  }

  // ── Album view ───────────────────────────────────────────────────────────
  const videos = activeSport?.videos ?? []

  const renderVideo = (v, i) => {
    let embed
    if (v.type === 'local') {
      embed = <video controls playsInline><source src={v.src} type="video/mp4" /></video>
    } else if (v.type === 'vimeo') {
      embed = (
        <iframe
          src={`https://player.vimeo.com/video/${v.id}?autopause=0&player_id=0&app_id=58479`}
          title={v.title} frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
          allowFullScreen
        />
      )
    } else {
      embed = (
        <iframe
          src={`https://www.youtube.com/embed/${v.id}`}
          title={v.title} frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )
    }
    return (
      <div key={i} className="hype-video">
        <div className="hype-video__player">{embed}</div>
        {v.title && <p className="hype-video__title">{v.title}</p>}
      </div>
    )
  }

  return (
    <section className="portfolio" id="portfolio">
      <div className="container">

        {/* Breadcrumb */}
        <div className="portfolio__nav">
          <button className="portfolio__back" onClick={() => setView('collections')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Collections
          </button>
          <span className="portfolio__nav-sep">/</span>
          <span className="portfolio__nav-current">{activeSport?.label}</span>
        </div>

        {/* Sport showcase header */}
        <div className="showcase-header" style={{ '--sport-color': activeSport?.color }}>
          <div className="showcase-header__accent" />
          <div className="showcase-header__body">
            <span className="showcase-header__icon">{activeSport?.icon}</span>
            <div className="showcase-header__text">
              <h2 className="showcase-header__title">{activeSport?.label}</h2>
              <div className="showcase-header__stats">
                <span>{albumItems.length} Photos</span>
                {videos.length > 0 && (
                  <>
                    <span className="showcase-header__dot">·</span>
                    <span>{videos.length} Hype Video{videos.length > 1 ? 's' : ''}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Hype Reel — above photos */}
        {videos.length > 0 && (
          <div className="hype-reel">
            <div className="section-divider">
              <span className="section-divider__label">Hype Reel</span>
            </div>
            <div className={`hype-reel__grid${videos.length > 1 ? ' hype-reel__grid--multi' : ''}`}>
              {videos.map(renderVideo)}
            </div>
          </div>
        )}

        {/* Photo Gallery */}
        <div className="gallery-section">
          <div className="section-divider">
            <span className="section-divider__label">Photo Gallery</span>
          </div>
          <div className="portfolio__masonry">
            {albumItems.map(item => (
              <div
                key={item.id}
                className="portfolio__item"
                onClick={() => setLightbox(item)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && setLightbox(item)}
                aria-label={`View ${activeSport?.label} photo ${item.id}`}
              >
                <img src={item.src} alt={`${activeSport?.label} photography by B-Rad Productions`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>

      </div>

      {lightbox && (
        <div
          className="lightbox"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox"
          onKeyDown={e => e.key === 'Escape' && setLightbox(null)}
          tabIndex={-1}
        >
          <button className="lightbox__close" aria-label="Close lightbox" onClick={() => setLightbox(null)}>&#10005;</button>
          <div className="lightbox__inner" onClick={e => e.stopPropagation()}>
            <img src={lightbox.src} alt={`${activeSport?.label} photography by B-Rad Productions`} />
            <div className="lightbox__caption">
              <span>{activeSport?.label}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

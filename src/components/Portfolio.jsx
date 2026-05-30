import { useState } from 'react'
import './Portfolio.css'

const items = [
  { id: 1, type: 'photo', category: 'Sports', title: 'Game Day', src: 'https://picsum.photos/seed/sport1/800/600', span: 'wide' },
  { id: 2, type: 'photo', category: 'Scenic', title: 'Mountain Light', src: 'https://picsum.photos/seed/scenic1/600/800', span: 'tall' },
  { id: 3, type: 'video', category: 'Sports', title: 'Highlight Reel', src: 'https://picsum.photos/seed/sport2/800/600', span: 'normal' },
  { id: 4, type: 'photo', category: 'Scenic', title: 'Golden Hour', src: 'https://picsum.photos/seed/scenic2/800/600', span: 'normal' },
  { id: 5, type: 'photo', category: 'Portraits', title: 'Athlete Portrait', src: 'https://picsum.photos/seed/port2/800/800', span: 'normal' },
  { id: 6, type: 'video', category: 'Scenic', title: 'Landscape Cinema', src: 'https://picsum.photos/seed/scenic3/800/600', span: 'wide' },
  { id: 7, type: 'photo', category: 'Sports', title: 'Action Shot', src: 'https://picsum.photos/seed/sport3/600/800', span: 'tall' },
  { id: 8, type: 'photo', category: 'Portraits', title: 'Outdoor Session', src: 'https://picsum.photos/seed/port1/800/600', span: 'normal' },
  { id: 9, type: 'video', category: 'Sports', title: 'Game Film', src: 'https://picsum.photos/seed/sport4/800/600', span: 'normal' },
]

const filters = ['All', 'Photo', 'Video', 'Sports', 'Scenic', 'Portraits']

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered = active === 'All'
    ? items
    : items.filter(i =>
        i.type === active.toLowerCase() || i.category === active
      )

  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        <div className="portfolio__header">
          <p className="section-label">Our Work</p>
          <h2 className="section-title">Portfolio</h2>
          <p className="section-subtitle">
            From fast-paced sports action to sweeping scenic shots — each frame tells the story of the moment.
          </p>
        </div>

        <div className="portfolio__filters" role="group" aria-label="Filter portfolio">
          {filters.map(f => (
            <button
              key={f}
              className={`portfolio__filter${active === f ? ' portfolio__filter--active' : ''}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="portfolio__grid">
          {filtered.map(item => (
            <div
              key={item.id}
              className={`portfolio__item portfolio__item--${item.span}`}
              onClick={() => setLightbox(item)}
            >
              <img src={item.src} alt={item.title} loading="lazy" />
              <div className="portfolio__item-overlay">
                {item.type === 'video' && (
                  <div className="portfolio__play">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                )}
                <div className="portfolio__item-info">
                  <span className="portfolio__item-category">{item.category}</span>
                  <span className="portfolio__item-title">{item.title}</span>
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
            <img src={lightbox.src.replace('/600', '/1200').replace('/800/600', '/1200/900')} alt={lightbox.title} />
            <div className="lightbox__caption">
              <span>{lightbox.category}</span>
              <strong>{lightbox.title}</strong>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

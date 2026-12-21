import './About.css'

const favPhotos = [
  '/portfolio/football/1J0A0491.jpg',
  '/portfolio/basketball/283A0946.jpg',
  '/portfolio/baseball/DSC04601.jpg',
]

const gear = [
  'Sony Mirrorless Body',
  '70-200mm f/2.8 Lens',
  '24-70mm f/2.8 Lens',
  'DJI Drone',
  'Rode Wireless Mic',
  'Peak Design Bag',
]

const loves = [
  'Sports & action',
  'Cinematic storytelling',
  'Golden hour light',
  'Slow-motion reels',
  'Behind-the-scenes moments',
]

export default function About({ onContact }) {
  return (
    <section className="about" id="about">
      <div className="container">

        <div className="paper-card">

          {/* Camera graphic */}
          <div className="paper-card__camera-wrap">
            <svg className="paper-card__cam-svg" viewBox="0 0 120 86" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="22" width="116" height="62" rx="7" stroke="#1a1a1a" strokeWidth="3"/>
              <path d="M38 22V16a5 5 0 0 1 5-5h34a5 5 0 0 1 5 5v6" stroke="#1a1a1a" strokeWidth="3"/>
              <circle cx="60" cy="53" r="18" stroke="#1a1a1a" strokeWidth="3"/>
              <circle cx="60" cy="53" r="10" stroke="#1a1a1a" strokeWidth="2.5"/>
              <circle cx="60" cy="53" r="4" fill="#1a1a1a"/>
              <circle cx="98" cy="34" r="4.5" stroke="#1a1a1a" strokeWidth="2.5"/>
              <rect x="12" y="32" width="14" height="8" rx="2" stroke="#1a1a1a" strokeWidth="2"/>
            </svg>
            <span className="paper-card__cam-label">B-Rad Productions</span>
          </div>

          <div className="paper-card__body">

            {/* ── Left column ── */}
            <div className="paper-card__left">
              <div className="paper-card__photo-wrap">
                <img
                  src="/brad-portrait.jpg"
                  alt="Brad — B-Rad Productions"
                />
              </div>

              <div className="paper-card__section">
                <h4 className="paper-card__section-title">
                  <span className="paper-card__section-icon">🎒</span>
                  In My Bag
                </h4>
                <ul className="paper-card__list">
                  {gear.map(g => <li key={g}>· {g}</li>)}
                </ul>
              </div>

              <div className="paper-card__section">
                <h4 className="paper-card__section-title">
                  <span className="paper-card__section-icon">❤️</span>
                  Things I Love
                </h4>
                <ul className="paper-card__list">
                  {loves.map(l => <li key={l}>· {l}</li>)}
                </ul>
              </div>
            </div>

            {/* ── Right column ── */}
            <div className="paper-card__right">
              <p className="paper-card__eyebrow">Hey, I'm Brad</p>
              <h2 className="paper-card__heading">
                Fine Art Sports &<br />Cinematic Photography
              </h2>

              <p className="paper-card__bio">
                It started with my grandfather's camera. When he passed, I picked it up,
                learned everything I could, and never put it down. Every shot since has been
                a way to keep his memory alive — and that's still what drives every frame I take.
              </p>
              <p className="paper-card__bio">
                My style blends cinematic technique with a natural, documentary approach —
                because the best moments are the ones you didn't plan.
              </p>

              <div className="paper-card__divider" />

              <h4 className="paper-card__section-title">My Favorite Work</h4>
              <div className="paper-card__fav-photos">
                {favPhotos.map((src, i) => (
                  <div key={i} className="paper-card__fav-photo">
                    <img src={src} alt="Favorite shot" />
                  </div>
                ))}
              </div>

              <div className="paper-card__divider" />

              <div className="paper-card__stats">
                <div className="paper-card__stat">
                  <span className="paper-card__stat-num">25+</span>
                  <span className="paper-card__stat-label">Sessions</span>
                </div>
                <div className="paper-card__stat-sep">◆</div>
                <div className="paper-card__stat">
                  <span className="paper-card__stat-num">4+</span>
                  <span className="paper-card__stat-label">Years in A/V</span>
                </div>
                <div className="paper-card__stat-sep">◆</div>
                <div className="paper-card__stat">
                  <span className="paper-card__stat-num">100%</span>
                  <span className="paper-card__stat-label">Satisfaction</span>
                </div>
              </div>

              <div className="paper-card__divider" />

              <h4 className="paper-card__why-title">Why Work With Me?</h4>
              <p className="paper-card__why-text">
                I show up early, stay late, and treat every event like it's the most important
                one I've ever shot — because for you, it is. You'll get fast turnaround,
                honest communication, and photos worth framing.
              </p>

              <button className="paper-card__cta" onClick={() => onContact?.()}>
                Let's Connect
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

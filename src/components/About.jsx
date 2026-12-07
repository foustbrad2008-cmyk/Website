import './About.css'

const highlights = [
  { icon: '📷', label: 'Photography', desc: 'Sports, scenic, portrait & commercial' },
  { icon: '🎬', label: 'Videography', desc: 'Cinematic films, events & brand storytelling' },
  { icon: '✏️', label: 'Post-Production', desc: 'Color grading, editing & delivery' },
]

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about__grid">
          <div className="about__visual">
            <div className="about__img-frame">
              <img
                src="https://picsum.photos/seed/brad-portrait/600/750"
                alt="Brad — B-Rad Productions"
              />
              <div className="about__img-accent" />
            </div>
            <div className="about__badge">
              <span className="about__badge-num">4+</span>
              <span className="about__badge-text">Years in<br />Audio Visual</span>
            </div>
          </div>

          <div className="about__content">
            <p className="section-label">About Me</p>
            <h2 className="section-title">Behind the Lens</h2>
            <p className="about__bio">
              Hey, I'm <strong>Brad</strong> — the creative eye behind B-Rad Productions.
              It started with my grandfather's camera. When he passed, I picked it up,
              learned everything I could, and never put it down. Every shot since has been
              a way to keep his memory alive — and that's still what drives every frame I take.
            </p>
            <p className="about__bio">
              My style blends cinematic technique with a natural, documentary approach —
              because the best moments are the ones you didn't plan.
            </p>

            <div className="about__highlights">
              {highlights.map(h => (
                <div key={h.label} className="about__highlight">
                  <span className="about__highlight-icon">{h.icon}</span>
                  <div>
                    <strong className="about__highlight-label">{h.label}</strong>
                    <p className="about__highlight-desc">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a href="#services" className="about__cta">
              See What I Offer
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

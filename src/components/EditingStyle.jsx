import './EditingStyle.css'

const styles = [
  {
    name: 'Game Day Contrast',
    desc: 'Built for sports. Punchy midtones, deep blacks under stadium lights, and sharp clarity on fast movement. This is the look I use on football and basketball — every hit, every drive, every play pops off the screen.',
    tags: ['High Contrast', 'Motion Clarity', 'Stadium Light'],
    palette: ['#0d0d0d', '#1f1f1f', '#c9a96e', '#f0f0f0'],
    src: 'https://picsum.photos/seed/edit-dark/600/400',
  },
  {
    name: 'Warm & Alive',
    desc: 'Used on outdoor games, track meets, and golden hour scenics. I lift the shadows slightly, pull warmth into the highlights, and let the natural energy of the environment breathe. Nothing over-processed — it just feels real.',
    tags: ['Lifted Shadows', 'Warm Highlights', 'Natural Feel'],
    palette: ['#1c1208', '#3a2810', '#d4902a', '#f2d49a'],
    src: 'https://picsum.photos/seed/edit-gold/600/400',
  },
  {
    name: 'Open Air Scenic',
    desc: 'Reserved for landscape and nature work. Clean exposure, true-to-life sky color, and fine detail in the midtones. No heavy filters — I let the location do the work and just make sure the frame is technically clean.',
    tags: ['Clean Exposure', 'True Sky Color', 'Fine Detail'],
    palette: ['#0e1a26', '#1e3a52', '#5098c8', '#cce4f5'],
    src: 'https://picsum.photos/seed/edit-scenic/600/400',
  },
]

const motionTags = [
  '🎞 120fps Slow Motion', '✂️ Beat-Synced Cuts', '🔊 Licensed Music',
  '🎨 DaVinci Resolve Grade', '📐 Stabilized Handheld', '⚡ Same-Day Reels',
  '🌅 Natural Light Priority', '🏆 Best Play Highlights', '🎬 J-Cut Transitions',
]

export default function EditingStyle() {
  return (
    <section className="editing" id="style">
      <div className="container">
        <div className="editing__header">
          <p className="section-label">Post-Production</p>
          <h2 className="section-title">Editing Style</h2>
          <p className="section-subtitle">
            Three grades I rotate through depending on the sport, the lighting, and the mood of the day.
          </p>
        </div>

        <div className="editing__styles">
          {styles.map((s, i) => (
            <div key={s.name} className="style-card">
              <div className="style-card__img">
                <img src={s.src} alt={s.name} loading="lazy" />
                <div className="style-card__img-overlay" />
              </div>

              <div className="style-card__body">
                <div className="style-card__palette">
                  {s.palette.map(c => (
                    <span key={c} className="style-card__swatch" style={{ background: c }} title={c} />
                  ))}
                </div>

                <h3 className="style-card__name">{s.name}</h3>
                <p className="style-card__desc">{s.desc}</p>

                <div className="style-card__tags">
                  {s.tags.map(t => (
                    <span key={t} className="style-card__tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="editing__motion">
          <h3 className="editing__motion-title">Signature Techniques</h3>
          <div className="editing__motion-tags">
            {motionTags.map(t => (
              <span key={t} className="editing__motion-tag">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

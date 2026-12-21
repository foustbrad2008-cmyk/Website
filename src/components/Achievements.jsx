import { useRef, useEffect } from 'react'
import './Achievements.css'

const achievements = [
  { icon: '📸', value: '25+',       label: 'Sessions Shot' },
  { icon: '🏆', value: '4+',        label: 'Years in A/V' },
  { icon: '🎮', value: '6 Sports',  label: 'Covered' },
  { icon: '🎬', value: '4K',        label: 'Every Delivery' },
  { icon: '⚡', value: '48hr',      label: 'Turnaround' },
  { icon: '📽',  value: 'RAW',       label: 'Files Shot' },
  { icon: '🎨', value: 'DaVinci',   label: 'Color Grade' },
  { icon: '✂️', value: 'Premiere',  label: 'Pro Edit Suite' },
  { icon: '🚁', value: 'Drone',     label: 'Aerial Coverage' },
  { icon: '🎙', value: 'Synced',    label: 'Audio on Every Film' },
  { icon: '🏫', value: 'Youth',     label: 'to Varsity Level' },
  { icon: '📲', value: 'Social',    label: 'Ready Cuts Included' },
]

// Duplicate for seamless loop
const doubled = [...achievements, ...achievements]

export default function Achievements() {
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let paused = false

    const pause  = () => { paused = true }
    const resume = () => { paused = false }
    track.addEventListener('mouseenter', pause)
    track.addEventListener('mouseleave', resume)
    return () => {
      track.removeEventListener('mouseenter', pause)
      track.removeEventListener('mouseleave', resume)
    }
  }, [])

  return (
    <section className="achievements" id="achievements">
      <div className="achievements__header container">
        <p className="section-label">Milestones</p>
        <h2 className="section-title">Achievements</h2>
      </div>

      <div className="achievements__track-wrap">
        <div className="achievements__track" ref={trackRef}>
          {doubled.map((a, i) => (
            <div key={i} className="achievement-card">
              <span className="achievement-card__icon">{a.icon}</span>
              <span className="achievement-card__value">{a.value}</span>
              <span className="achievement-card__label">{a.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

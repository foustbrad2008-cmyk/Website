import './Logo.css'

export default function Logo({ size = 'md' }) {
  return (
    <span className={`logo logo--${size}`}>
      <span className="logo__icon" aria-hidden="true">
        <svg viewBox="0 0 44 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo__camera">
          {/* Body */}
          <rect x="1" y="9" width="42" height="21" rx="3" className="logo__body" />
          {/* Viewfinder bump */}
          <rect x="13" y="4" width="11" height="7" rx="2" className="logo__body" />
          {/* Shutter button */}
          <rect x="28" y="4.5" width="6" height="3" rx="1.5" className="logo__shutter" />
          {/* Flash */}
          <circle cx="6.5" cy="14" r="2" className="logo__flash" />
          {/* Lens housing */}
          <circle cx="22" cy="20" r="8.5" className="logo__lens-housing" />
          {/* Lens glass */}
          <circle cx="22" cy="20" r="6" className="logo__lens-glass" />
          {/* Lens inner reflection */}
          <circle cx="22" cy="20" r="3.2" className="logo__lens-inner" />
          {/* Lens glare */}
          <circle cx="19.5" cy="17.5" r="1.2" className="logo__glare" />
          {/* Animated focus ring */}
          <circle cx="22" cy="20" r="8.5" className="logo__focus-ring" />
        </svg>
      </span>

      <span className="logo__text">
        <span className="logo__brad">
          <span className="logo__b">B</span>
          <span className="logo__rad">-RAD</span>
        </span>
        <span className="logo__productions">PRODUCTIONS</span>
      </span>
    </span>
  )
}

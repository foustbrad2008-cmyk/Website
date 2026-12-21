import './Services.css'

const packages = [
  {
    id: 'portrait',
    icon: '👤',
    name: 'Portrait',
    tagline: 'Individuals & Athletes',
    price: '$299',
    unit: 'session',
    popular: false,
    features: [
      '2-hour photo session',
      '1 location of your choice',
      '50+ edited digital images',
      'Online gallery delivery',
      'Print release included',
    ],
  },
  {
    id: 'sports',
    icon: '🏆',
    name: 'Sports',
    tagline: 'Action, energy & big moments',
    price: '$349',
    unit: 'event',
    popular: true,
    features: [
      'Full game / event coverage',
      'High-speed action photography',
      'Cinematic highlight film (3–5 min)',
      '100+ edited digital images',
      'Private online gallery',
      'Quick 48-hour turnaround',
      'Print release included',
    ],
  },
  {
    id: 'commercial',
    icon: '🏢',
    name: 'Commercial',
    tagline: 'Brands & Businesses',
    price: 'Custom',
    unit: 'quote',
    popular: false,
    features: [
      'Brand photography & video',
      'Product & lifestyle shoots',
      'Social media content packages',
      'Corporate event coverage',
      'Quick 5-day turnaround',
      'Full commercial licensing',
    ],
  },
]

const addons = [
  { label: 'Drone aerial footage', price: '+$200' },
  { label: 'Same-day edited reel', price: '+$350' },
  { label: 'Slow-motion package', price: '+$150' },
  { label: 'Second shooter', price: '+$300' },
]

export default function Services({ onContact }) {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services__header">
          <p className="section-label">What We Offer</p>
          <h2 className="section-title">Services & Pricing</h2>
          <p className="section-subtitle">
            Transparent pricing, no surprises. Every package includes professional post-production and a private online gallery.
          </p>
        </div>

        <div className="services__grid">
          {packages.map(pkg => (
            <div key={pkg.id} className={`services__card${pkg.popular ? ' services__card--popular' : ''}`}>
              {pkg.popular && <div className="services__popular-badge">Most Popular</div>}

              <div className="services__card-top">
                <span className="services__icon">{pkg.icon}</span>
                <h3 className="services__name">{pkg.name}</h3>
                <p className="services__tagline">{pkg.tagline}</p>
                <div className="services__price">
                  <span className="services__price-amount">{pkg.price}</span>
                  <span className="services__price-unit">/ {pkg.unit}</span>
                </div>
              </div>

              <ul className="services__features">
                {pkg.features.map(f => (
                  <li key={f} className="services__feature">
                    <svg className="services__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className={`services__btn${pkg.popular ? ' services__btn--primary' : ''}`}
                onClick={() => onContact?.(pkg.name + ' Session')}
              >
                Get in Touch
              </button>
            </div>
          ))}
        </div>

        <div className="services__addons">
          <h3 className="services__addons-title">Add-Ons</h3>
          <div className="services__addons-grid">
            {addons.map(a => (
              <div key={a.label} className="services__addon">
                <span className="services__addon-label">{a.label}</span>
                <span className="services__addon-price">{a.price}</span>
              </div>
            ))}
          </div>
          <p className="services__addons-note">
            * All packages can be customized. Contact us for a personalized quote.
          </p>
        </div>
      </div>
    </section>
  )
}

import { useEffect } from 'react'
import './LegalModal.css'

const policies = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'December 29, 2026',
    body: `
<h3>Who We Are</h3>
<p>B-Rad Productions ("we," "our," or "us") is a photography and videography business operated by Brad Foust, based in Georgia. Contact: brad@b-radproductions.com</p>

<h3>What Data We Collect</h3>
<p><strong>When you submit a form:</strong> your name, email address, location/address, services of interest, and any message you provide.</p>
<p><strong>Automatically:</strong> your IP address is logged when you submit a form, solely to detect spam and fraud. We do not build profiles from IP data.</p>
<p><strong>Analytics:</strong> if you accept cookies, Microsoft Clarity collects anonymized session data (page views, clicks, scroll depth) to help us improve the site. No personally identifiable information is shared with Clarity.</p>

<h3>How We Use Your Data</h3>
<ul>
<li>To respond to your inquiry or booking request</li>
<li>To send your requested promo code and occasional updates (only if you opted in)</li>
<li>To detect and prevent spam or abuse</li>
<li>To improve our website using anonymized analytics</li>
</ul>
<p>We do not sell, rent, or share your personal data with third parties for marketing purposes.</p>

<h3>Third-Party Services</h3>
<ul>
<li><strong>Netlify</strong> — hosts this website and stores form submissions. <a href="https://www.netlify.com/privacy/" target="_blank" rel="noopener">Netlify Privacy Policy</a></li>
<li><strong>Resend</strong> — delivers transactional emails. <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener">Resend Privacy Policy</a></li>
<li><strong>Microsoft Clarity</strong> — analytics (only loaded with your consent). <a href="https://privacy.microsoft.com/en-us/privacystatement" target="_blank" rel="noopener">Microsoft Privacy Statement</a></li>
<li><strong>Google Fonts</strong> — serves fonts; Google may log font requests. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google Privacy Policy</a></li>
</ul>

<h3>Data Retention</h3>
<p>Form submissions are retained for up to 2 years. Email marketing opt-ins are retained until you unsubscribe or request deletion.</p>

<h3>Your Rights</h3>
<p>You have the right to access, correct, or delete your personal data. To make a request, email <strong>brad@b-radproductions.com</strong> with the subject line "Data Request." We will respond within 30 days.</p>

<h3>Children's Privacy</h3>
<p>This site is not directed to children under 13. We do not knowingly collect data from children. If you believe a child has submitted data, contact us immediately.</p>

<h3>Changes to This Policy</h3>
<p>We may update this policy. Changes will be posted on this page with an updated date. Continued use of the site constitutes acceptance.</p>
    `,
  },

  terms: {
    title: 'Terms of Service',
    updated: 'December 29, 2026',
    body: `
<h3>Agreement</h3>
<p>By using this website or booking services with B-Rad Productions, you agree to these Terms of Service.</p>

<h3>Services</h3>
<p>B-Rad Productions provides photography and videography services including sports event coverage, portrait sessions, commercial shoots, and cinematic highlight films. All services are subject to availability and require a signed booking agreement.</p>

<h3>Booking & Payment</h3>
<ul>
<li>A non-refundable deposit of 50% is required to secure your date.</li>
<li>The remaining balance is due on the day of the session.</li>
<li>Prices are as listed; no hidden fees. Any add-ons are agreed upon in writing before the session.</li>
<li>Promo codes must be presented at the time of booking and cannot be applied retroactively.</li>
</ul>

<h3>Cancellation</h3>
<ul>
<li>Cancellations made 7+ days before the session: full refund minus the deposit.</li>
<li>Cancellations made 2–6 days before: deposit is forfeited; no additional charge.</li>
<li>Cancellations made within 48 hours: 50% of the remaining balance is due.</li>
<li>No-shows: full session fee is charged.</li>
</ul>

<h3>Intellectual Property</h3>
<p>All photographs and videos created by B-Rad Productions remain the intellectual property of Brad Foust. Clients receive a personal-use license for images delivered. Commercial use, resale, or redistribution of images requires a separate written agreement.</p>
<p>B-Rad Productions reserves the right to use images for portfolio, marketing, and social media unless a written non-disclosure agreement is in place.</p>

<h3>Liability</h3>
<p>B-Rad Productions will make every effort to deliver high-quality results. In the event of equipment failure, illness, or circumstances beyond our control, liability is limited to a full refund of amounts paid. We are not liable for indirect or consequential damages.</p>

<h3>Governing Law</h3>
<p>These terms are governed by the laws of the State of Georgia, USA.</p>
    `,
  },

  refund: {
    title: 'Refund Policy',
    updated: 'December 29, 2026',
    body: `
<h3>Deposits</h3>
<p>All bookings require a 50% non-refundable deposit to secure the date. This deposit compensates for holding the date and turning away other clients.</p>

<h3>Cancellation Refunds</h3>
<ul>
<li><strong>7+ days before session:</strong> Full refund of any amount paid beyond the deposit.</li>
<li><strong>2–6 days before session:</strong> Deposit forfeited; no additional charge.</li>
<li><strong>Within 48 hours:</strong> 50% of remaining balance is due in addition to the deposit.</li>
<li><strong>No-show:</strong> Full session fee is charged.</li>
</ul>

<h3>Rescheduling</h3>
<p>Sessions may be rescheduled once at no charge if requested 48+ hours in advance. A second reschedule will require a new deposit.</p>

<h3>Weather & Force Majeure</h3>
<p>Outdoor sessions affected by severe weather may be rescheduled at no charge. Final call on weather cancellation is made jointly 2 hours before the session.</p>

<h3>Delivered Work</h3>
<p>Digital images and videos are non-refundable once delivered. If you are dissatisfied with your results, contact us within 7 days and we will work to address your concerns.</p>

<h3>How to Request a Refund</h3>
<p>Email brad@b-radproductions.com with your booking details and reason for the request. We will respond within 3 business days.</p>
    `,
  },

  cookies: {
    title: 'Cookie Policy',
    updated: 'December 29, 2026',
    body: `
<h3>What Are Cookies</h3>
<p>Cookies are small text files stored on your device when you visit a website. We also use localStorage (a similar browser technology) to remember your preferences.</p>

<h3>What We Use</h3>
<p><strong>Essential (always active):</strong></p>
<ul>
<li><code>brad_visitor</code> — remembers whether you have submitted the welcome form, so we don't show it repeatedly.</li>
<li><code>brad_cookie_consent</code> — stores your cookie preference so we don't ask again.</li>
</ul>

<p><strong>Analytics (only with your consent):</strong></p>
<ul>
<li><strong>Microsoft Clarity</strong> — records anonymized session data including pages visited, clicks, and scroll behavior. No personally identifiable information is shared. <a href="https://privacy.microsoft.com/en-us/privacystatement" target="_blank" rel="noopener">Learn more</a></li>
</ul>

<h3>No Advertising Cookies</h3>
<p>We do not use advertising, tracking, or retargeting cookies.</p>

<h3>How to Control Cookies</h3>
<p>You can change your cookie preference at any time by clicking "Cookie Settings" in the footer. You can also clear cookies through your browser settings — this will not affect your ability to use the site.</p>

<h3>Third-Party Cookies</h3>
<p>Google Fonts may set a cookie when loading fonts. We have no control over third-party cookies. See Google's cookie policy for details.</p>
    `,
  },
}

export default function LegalModal({ page, onClose, onCookieSettings }) {
  const policy = policies[page]

  useEffect(() => {
    if (page) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [page])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!page || !policy) return null

  return (
    <div className="legal-bg" onClick={onClose} role="dialog" aria-modal="true" aria-label={policy.title}>
      <div className="legal-modal" onClick={e => e.stopPropagation()}>
        <button className="legal-modal__close" onClick={onClose} aria-label="Close">&#10005;</button>
        <div className="legal-modal__header">
          <h2 className="legal-modal__title">{policy.title}</h2>
          <p className="legal-modal__updated">Last updated: {policy.updated}</p>
        </div>
        <div
          className="legal-modal__body"
          dangerouslySetInnerHTML={{ __html: policy.body }}
        />
        {page === 'cookies' && (
          <div className="legal-modal__footer">
            <button className="legal-modal__settings-btn" onClick={() => { onClose(); onCookieSettings?.() }}>
              Manage Cookie Settings
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

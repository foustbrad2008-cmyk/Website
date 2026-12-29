export default async (req, context) => {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 })
  }

  let body
  try {
    body = await req.json()
  } catch {
    return new Response('Bad request', { status: 400 })
  }

  const { email, name, promoCode } = body
  if (!email || !promoCode) {
    return new Response('Missing fields', { status: 400 })
  }

  // Get visitor IP from Netlify headers
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-nf-client-connection-ip') ||
    'unknown'

  const resendKey = process.env.RESEND_API_KEY
  if (!resendKey) {
    console.error('Missing RESEND_API_KEY env var')
    return new Response(JSON.stringify({ error: 'Email service not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const firstName = name?.split(' ')[0] || 'there'

  const html = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="UTF-8"></head>
    <body style="margin:0;padding:0;background:#0a0a0a;font-family:-apple-system,sans-serif;">
      <div style="max-width:560px;margin:0 auto;padding:40px 24px;">

        <div style="text-align:center;margin-bottom:36px;">
          <h1 style="font-size:28px;font-weight:700;color:#c9a96e;letter-spacing:0.08em;margin:0;">
            B-RAD PRODUCTIONS
          </h1>
          <p style="color:#555;font-size:12px;letter-spacing:0.2em;text-transform:uppercase;margin:6px 0 0;">
            Photography &amp; Cinematography
          </p>
        </div>

        <div style="background:#111;border:1px solid #222;border-radius:6px;padding:36px 32px;">
          <p style="color:#888;font-size:13px;letter-spacing:0.15em;text-transform:uppercase;margin:0 0 8px;">
            Hey ${firstName} 👋
          </p>
          <h2 style="color:#f0f0f0;font-size:22px;font-weight:700;margin:0 0 20px;line-height:1.3;">
            Here's your exclusive first-session discount
          </h2>
          <p style="color:#aaa;font-size:14px;line-height:1.7;margin:0 0 28px;">
            Thanks for checking out B-Rad Productions! As a thank-you for joining the list,
            I'm giving you a special discount off your first photography or video session.
          </p>

          <div style="background:#0a0a0a;border:1px dashed #c9a96e;border-radius:4px;padding:20px;text-align:center;margin-bottom:28px;">
            <p style="color:#888;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;margin:0 0 8px;">
              Your Promo Code
            </p>
            <p style="color:#c9a96e;font-size:28px;font-weight:700;letter-spacing:0.15em;margin:0;">
              ${promoCode}
            </p>
            <p style="color:#555;font-size:11px;margin:8px 0 0;">
              Save 10% off your first session · mention this code when booking
            </p>
          </div>

          <p style="color:#aaa;font-size:13px;line-height:1.7;margin:0 0 28px;">
            I shoot sports, portraits, commercial work, and cinematic highlight films.
            Just reply to this email or use the form on the site — I'll get back to you within 24 hours.
          </p>

          <div style="text-align:center;">
            <a href="https://b-radproductions.com" style="display:inline-block;background:#c9a96e;color:#0a0a0a;font-size:13px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;padding:14px 28px;border-radius:4px;text-decoration:none;">
              View Portfolio
            </a>
          </div>
        </div>

        <p style="color:#333;font-size:11px;text-align:center;margin-top:24px;line-height:1.7;">
          © ${new Date().getFullYear()} B-Rad Productions · Georgia, USA<br>
          You're receiving this because you signed up at b-radproductions.com<br>
          <a href="mailto:brad@b-radproductions.com?subject=Unsubscribe" style="color:#555;">Unsubscribe</a>
          &nbsp;·&nbsp;
          <a href="https://b-radproductions.com" style="color:#555;">Privacy Policy</a>
        </p>
      </div>
    </body>
    </html>
  `

  try {
    const resRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'B-Rad Productions <brad@b-radproductions.com>',
        to: [email],
        subject: `Your 10% off promo code — B-Rad Productions 📸`,
        html,
      }),
    })

    if (!resRes.ok) {
      const err = await resRes.text()
      console.error('Resend error:', err)
      return new Response(JSON.stringify({ error: 'Send failed' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    console.log(`Promo sent to ${email} | IP: ${ip} | Code: ${promoCode}`)

    return new Response(JSON.stringify({ ok: true, ip }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    console.error('Send failed:', err.message)
    return new Response(JSON.stringify({ error: 'Send failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}

export const config = { path: '/api/send-promo' }

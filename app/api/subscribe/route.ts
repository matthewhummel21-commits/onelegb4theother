import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { buildWelcomeEmailHtml } from '@/lib/welcome-email'
import { withinRateLimit } from '@/lib/rate-limit'
import { honeypotFilled } from '@/lib/honeypot'

export async function POST(req: NextRequest) {
  try {
    if (!withinRateLimit(req, 'subscribe', 8, 10 * 60 * 1000)) {
      return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 })
    }

    const { email, firstName, company_website: companyWebsite } = await req.json()
    if (honeypotFilled(companyWebsite)) {
      return NextResponse.json({ ok: true })
    }

    if (!email || typeof email !== 'string' || email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Valid email required' }, { status: 400 })
    }

    const resend = new Resend(process.env.RESEND_API_KEY)
    const audienceId = process.env.RESEND_AUDIENCE_ID!

    // Add to audience. Resend returns { error } instead of throwing.
    const created = await resend.contacts.create({
      email,
      firstName: firstName || undefined,
      unsubscribed: false,
      audienceId,
    })
    if (created.error) {
      console.error('[subscribe] contact save failed:', created.error)
      return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
    }

    // Send welcome email (best-effort — don't fail signup if this errors)
    try {
      const sent = await resend.emails.send({
        from: 'One Leg B4 the Other <newsletter@onelegb4theother.com>',
        to: email,
        subject: "You're in the mission 🎖️",
        html: buildWelcomeEmailHtml(firstName),
      })
      if (sent.error) {
        console.error('[subscribe] welcome email failed:', sent.error)
      }
    } catch (emailErr) {
      console.error('[subscribe] welcome email failed:', emailErr)
    }

    return NextResponse.json({ ok: true })
  } catch (err: unknown) {
    console.error('[subscribe]', err)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}

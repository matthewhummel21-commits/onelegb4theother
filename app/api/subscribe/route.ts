import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { buildWelcomeEmailHtml } from '@/lib/welcome-email'
import { withinRateLimit } from '@/lib/rate-limit'
import { honeypotFilled } from '@/lib/honeypot'

export async function POST(req: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  const audienceId = process.env.RESEND_AUDIENCE_ID!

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

    // Add to audience
    await resend.contacts.create({
      email,
      firstName: firstName || undefined,
      unsubscribed: false,
      audienceId,
    })

    // Send welcome email (best-effort — don't fail signup if this errors)
    try {
      await resend.emails.send({
        from: 'One Leg B4 the Other <newsletter@onelegb4theother.com>',
        to: email,
        subject: "You're in the mission 🎖️",
        html: buildWelcomeEmailHtml(firstName),
      })
    } catch (emailErr) {
      console.error('[subscribe] welcome email failed:', emailErr)
    }

    return NextResponse.json({ ok: true })
  } catch (err: unknown) {
    console.error('[subscribe]', err)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}

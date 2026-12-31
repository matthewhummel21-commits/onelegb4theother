'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { HoneypotField } from '@/components/honeypot-field'

export default function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [companyWebsite, setCompanyWebsite] = useState('')
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, company_website: companyWebsite }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Something went wrong')
      }

      setStatus('success')
      setEmail('')
      router.push('/newsletter/thank-you')
    } catch (err: unknown) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  return (
    <div className="w-full max-w-xl">
      <h2 className="font-heading text-2xl text-[#F7F4ED] mb-2">
        Get mission updates
      </h2>
      <p className="text-sm text-[#F7F4ED]/75 mb-4">
        Monthly stories, impact numbers, and ways to help — straight to your inbox.
      </p>

      {status === 'success' ? (
        <p className="text-green-400 font-medium text-sm">
          ✓ You&apos;re in. Welcome to the mission.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="relative flex gap-2">
          <HoneypotField value={companyWebsite} onChange={setCompanyWebsite} />
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            className="h-[52px] flex-1 rounded-[5px] border border-white/25 bg-white/10 px-4 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-white"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn btn-primary disabled:opacity-60"
          >
            {status === 'loading' ? 'Joining...' : 'Join'}
          </button>
        </form>
      )}

      {status === 'error' && (
        <p className="text-red-400 text-xs mt-2">{errorMsg}</p>
      )}
    </div>
  )
}

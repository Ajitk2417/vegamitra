'use client'

import { useEffect, useRef, useState } from 'react'
import Script from 'next/script'

type TurnstileAPI = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string
      theme: 'dark'
      size: 'flexible'
      action: string
      callback: (token: string) => void
      'expired-callback': () => void
      'error-callback': (code: string) => void
    }
  ) => string
  remove: (id: string) => void
}

type TurnstileWindow = Window & {
  turnstile?: TurnstileAPI
}

type Props = {
  onVerify: (token: string) => void
}

export default function Turnstile({ onVerify }: Props) {
  const container = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  const siteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

  useEffect(() => {
    if (!ready || !container.current || !siteKey) return

    const api = (window as TurnstileWindow).turnstile

    if (!api) return

    const widgetId = api.render(container.current, {
      sitekey: siteKey,
      theme: 'dark',
      size: 'flexible',
      action: 'contact',

      callback: (token) => {
        setFailed(false)
        onVerify(token)
      },

      'expired-callback': () => {
        onVerify('')
      },

      'error-callback': (code) => {
        console.error('Turnstile error code:', code)
        onVerify('')
        setFailed(true)
      },
    })

    return () => {
      api.remove(widgetId)
    }
  }, [ready, siteKey, onVerify])

  return (
    <div className="rounded-xl border border-white/10 bg-[#101e2b] p-4">
      <p className="mb-3 text-xs font-medium text-paper/70">
        Secure human verification
      </p>

      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setReady(true)}
        onError={() => setFailed(true)}
      />

      <div ref={container} className="w-full" />

      {(!siteKey || failed) && (
        <p role="alert" className="mt-2 text-xs text-red-300">
          Security verification unavailable.
          Please reload the page or contact us by email.
        </p>
      )}

      <p className="mt-3 text-xs text-paper/40">
        Protected by Cloudflare Turnstile.
      </p>
    </div>
  )
}

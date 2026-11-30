'use client'

import { useEffect, useState } from 'react'
import Script from 'next/script'
import Link from 'next/link'
import { ShieldCheck } from 'lucide-react'

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
const STORAGE_KEY = 'vegamitra-analytics-consent'

type Consent = 'accepted' | 'rejected' | null

export default function AnalyticsConsent() {
  const [consent, setConsent] = useState<Consent>(null)
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)

      if (saved === 'accepted' || saved === 'rejected') {
        setConsent(saved)
      } else {
        setOpen(true)
      }
    } catch {
      setOpen(true)
    }

    setReady(true)

    const handler = () => setOpen(true)

    window.addEventListener(
      'vegamitra-privacy-settings',
      handler
    )

    return () => {
      window.removeEventListener(
        'vegamitra-privacy-settings',
        handler
      )
    }
  }, [])

  function updateConsent(value: Consent) {
    try {
      localStorage.setItem(STORAGE_KEY, value || '')
    } catch {}

    if (GA_ID) {
      const analyticsWindow = window as unknown as
        Record<string, unknown>

      analyticsWindow[`ga-disable-${GA_ID}`] =
        value !== 'accepted'

      if (value === 'rejected') {
        document.cookie.split(';').forEach((cookie) => {
          const name = cookie.split('=')[0].trim()

          if (name === '_ga' || name.startsWith('_ga_')) {
            document.cookie =
              `${name}=; Max-Age=0; path=/`

            document.cookie =
              `${name}=; Max-Age=0; path=/; domain=.vegamitra.com`
          }
        })
      }
    }

    setConsent(value)
    setOpen(false)

    if (value === 'rejected' && consent === 'accepted') {
      window.location.reload()
    }
  }

  if (!ready || !GA_ID) return null

  return (
    <>
      {consent === 'accepted' && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />

          <Script
            id="vegamitra-ga4"
            strategy="afterInteractive"
          >
            {`
              window.dataLayer = window.dataLayer || [];

              function gtag(){
                window.dataLayer.push(arguments);
              }

              gtag('consent', 'default', {
                analytics_storage: 'granted',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied'
              });

              gtag('js', new Date());

              gtag('config', ${JSON.stringify(GA_ID)}, {
                allow_google_signals: false,
                allow_ad_personalization_signals: false
              });
            `}
          </Script>
        </>
      )}

      {open && (
        <section
          aria-label="Analytics privacy preferences"
          className="fixed bottom-4 left-4 right-4 z-[200] mx-auto max-w-xl rounded-2xl border border-[#38D9F5]/25 bg-[#142331] p-5 text-[#C3D0DC] shadow-2xl sm:bottom-6 sm:left-auto sm:right-6 sm:p-6"
        >
          <div className="mb-3 flex items-center gap-3">
            <ShieldCheck
              className="h-6 w-6 text-[#38D9F5]"
              aria-hidden="true"
            />

            <h2 className="text-lg font-semibold text-white">
              Your Privacy Matters
            </h2>
          </div>

          <p className="text-sm leading-relaxed">
            We use optional analytics to understand
            website performance and improve your
            experience. You can accept or decline
            analytics tracking.
          </p>

          <Link
            href="/privacy-policy"
            className="mt-3 inline-block text-sm text-[#38D9F5] underline"
          >
            Read our Privacy Policy
          </Link>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => updateConsent('rejected')}
              className="rounded-lg border border-[#38D9F5]/50 px-3 py-3 text-sm font-semibold text-[#38D9F5] transition hover:bg-[#38D9F5]/10"
            >
              Reject Analytics
            </button>

            <button
              type="button"
              onClick={() => updateConsent('accepted')}
              className="rounded-lg bg-[#38D9F5] px-3 py-3 text-sm font-semibold text-[#142331] transition hover:bg-white"
            >
              Accept Analytics
            </button>
          </div>
        </section>
      )}
    </>
  )
}


'use client'

import { trackEvent } from '@/lib/analytics'
import Link from 'next/link'
import {
  ArrowUpRight,
  ArrowUp,
  ArrowRight,
  Mail,
  Globe2,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react'
import { Logo } from '@/components/logo'
import { Reveal } from '@/components/motion-primitives'

const EMAIL = 'hello@vegamitra.com'

const WHATSAPP =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ''

const LINKS = [
  { label: 'Home', href: '/#home' },
  { label: 'Services', href: '/#services' },
  { label: 'Solutions', href: '/#solutions' },
  { label: 'About Us', href: '/#about' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Technology', href: '/#technology' },
  { label: 'Why Vegamitra', href: '/#why' },
  { label: 'Contact', href: '/#contact' },
]

const SERVICES = [
  'Managed IT Services',
  'IT Infrastructure',
  'Cybersecurity',
  'Printer & Document Solutions',
  'Web & Software Development',
  'Cloud & DevOps',
  'AI & Automation',
  'AMC & Technical Support',
]

const SOCIALS = [
  {
    label: 'LinkedIn',
    href: process.env.NEXT_PUBLIC_LINKEDIN_URL || '',
    short: 'in',
  },
  {
    label: 'Instagram',
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '',
    short: 'IG',
  },
  {
    label: 'GitHub',
    href: process.env.NEXT_PUBLIC_GITHUB_URL || '',
    short: 'GH',
  },
]

export function SiteFooter() {

  const year = new Date().getFullYear()

  const activeSocials = SOCIALS.filter(
    (social) => social.href
  )

  function scrollToTop() {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <footer
      className="relative isolate overflow-hidden border-t border-signal/15"
      style={{
        background:
          'linear-gradient(145deg, #142331 0%, #101e2b 50%, #0a1520 100%)',
      }}
    >

      {/* Background decoration */}

      <div
        aria-hidden="true"
        className="grid-bg pointer-events-none absolute inset-0 opacity-15"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 10% 0%, rgba(56,217,245,0.08), transparent 50%)',
        }}
      />

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/50 to-transparent" />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">

        {/* Partnership banner */}

        <Reveal className="flex flex-col gap-8 border-b border-white/10 py-14 md:flex-row md:items-center md:justify-between md:py-16">

          <div>

            <p className="eyebrow flex items-center gap-3 text-signal">

              <span className="size-2 rounded-full bg-signal shadow-[0_0_10px_#38d9f5]" />

              Your next technology partner

            </p>

            <h2 className="mt-5 text-3xl font-medium tracking-[-0.04em] text-paper md:text-5xl">

              Ready to move forward?

            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/55">

              Let&apos;s turn your technology challenges
              into business opportunities.

            </p>

          </div>

          <Link
            href="/#contact"
            className="group inline-flex w-fit shrink-0 items-center gap-5 rounded-full bg-signal px-7 py-4 text-sm font-semibold text-ink transition-all duration-300 hover:shadow-[0_0_30px_rgba(56,217,245,0.3)]"
          >

            Let&apos;s talk

            <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />

          </Link>

        </Reveal>

        {/* Main footer columns */}

        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">

          {/* Brand information */}

          <Reveal className="sm:col-span-2 lg:col-span-4">

            <div className="flex flex-col items-start">

              <Logo />

              <h3 className="mt-8 text-3xl font-medium leading-tight tracking-[-0.04em] text-paper">

                Your vision.

                <br />

                <span className="text-signal">
                  Our technology.
                </span>

              </h3>

              <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/55">

                Vegamitra Technologies brings together
                IT infrastructure, technical support,
                cybersecurity, software development
                and intelligent automation to support
                modern businesses.

              </p>

              <div className="mt-7 flex items-center gap-3">

                <ShieldCheck
                  strokeWidth={1.5}
                  className="size-5 text-signal"
                />

                <span className="text-xs tracking-wide text-paper/60">

                  Technology. Trust. Transformation.

                </span>

              </div>

              {/* Social media */}

              {activeSocials.length > 0 && (

                <div className="mt-8 flex flex-wrap gap-3">

                  {activeSocials.map(
                    ({ label, href, short }) => (

                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-paper/60 transition-all duration-300 hover:-translate-y-1 hover:border-signal/50 hover:bg-signal/10 hover:text-signal"
                      >

                        <span aria-hidden="true" className="text-xs font-bold">{short}</span>

                      </a>

                    )
                  )}

                </div>

              )}

            </div>

          </Reveal>

          {/* Quick navigation */}

          <Reveal
            delay={0.05}
            className="lg:col-span-2"
          >

            <nav aria-label="Footer navigation">

              <h3 className="eyebrow text-signal">

                Quick links

              </h3>

              <div className="mt-4 h-px w-10 bg-signal/40" />

              <ul className="mt-6 space-y-4">

                {LINKS.map((link) => (

                  <li key={link.href}>

                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-paper/60 transition-colors hover:text-signal"
                    >

                      <span className="size-1 rounded-full bg-paper/25 transition-colors group-hover:bg-signal" />

                      {link.label}

                      <ArrowUpRight className="size-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />

                    </Link>

                  </li>

                ))}

              </ul>

            </nav>

          </Reveal>

          {/* Services */}

          <Reveal
            delay={0.1}
            className="lg:col-span-3"
          >

            <nav aria-label="Footer services">

              <h3 className="eyebrow text-signal">

                Our services

              </h3>

              <div className="mt-4 h-px w-10 bg-signal/40" />

              <ul className="mt-6 space-y-4">

                {SERVICES.map((service) => (

                  <li key={service}>

                    <Link
                      href="/#services"
                      className="group inline-flex items-center gap-2 text-sm leading-relaxed text-paper/60 transition-colors hover:text-signal"
                    >

                      <span className="size-1 shrink-0 rounded-full bg-paper/25 transition-colors group-hover:bg-signal" />

                      {service}

                    </Link>

                  </li>

                ))}

              </ul>

            </nav>

          </Reveal>

          {/* Contact information */}

          <Reveal
            delay={0.15}
            className="sm:col-span-2 lg:col-span-3"
          >

            <h3 className="eyebrow text-signal">

              Connect with us

            </h3>

            <div className="mt-4 h-px w-10 bg-signal/40" />

            <div className="mt-6 flex flex-col gap-6">

              {/* Email */}

              <a
                href={`mailto:${EMAIL}`}
                className="group flex items-start gap-3"
              >

                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-signal/15 bg-signal/5 text-signal transition-colors group-hover:border-signal/50">

                  <Mail className="size-5" strokeWidth={1.5} />

                </div>

                <div className="min-w-0">

                  <p className="text-xs text-paper/40">
                    Business email
                  </p>

                  <p className="mt-1 break-all text-sm text-paper/80 transition-colors group-hover:text-signal">

                    {EMAIL}

                  </p>

                </div>

              </a>

              {/* Website */}

              <Link
                href="/"
                className="group flex items-start gap-3"
              >

                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-signal/15 bg-signal/5 text-signal transition-colors group-hover:border-signal/50">

                  <Globe2 className="size-5" strokeWidth={1.5} />

                </div>

                <div>

                  <p className="text-xs text-paper/40">
                    Website
                  </p>

                  <p className="mt-1 text-sm text-paper/80 transition-colors group-hover:text-signal">

                    vegamitra.com

                  </p>

                </div>

              </Link>

              {/* Location */}

              <div className="flex items-start gap-3">

                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-signal/15 bg-signal/5 text-signal">

                  <MapPin className="size-5" strokeWidth={1.5} />

                </div>

                <div>

                  <p className="text-xs text-paper/40">
                    Based in
                  </p>

                  <p className="mt-1 text-sm text-paper/80">

                    India

                  </p>

                </div>

              </div>

              {/* WhatsApp */}

              {WHATSAPP && (

                <a
                  onClick={() => trackEvent('whatsapp_click', { section: 'footer' })}
                  href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
                    'Hello Vegamitra, I would like to discuss a technology requirement.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3"
                >

                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-signal/15 bg-signal/5 text-signal">

                    <MessageCircle
                      className="size-5"
                      strokeWidth={1.5}
                    />

                  </div>

                  <div>

                    <p className="text-xs text-paper/40">
                      WhatsApp
                    </p>

                    <p className="mt-1 text-sm text-paper/80 group-hover:text-signal">

                      Start conversation

                    </p>

                  </div>

                </a>

              )}

              <Link
                href="/#contact"
                className="group mt-1 inline-flex w-fit items-center gap-3 text-sm font-medium text-signal"
              >

                Send an enquiry

                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />

              </Link>

            </div>

          </Reveal>

        </div>

        {/* Large metallic brand watermark */}

        <div
          aria-hidden="true"
          className="pointer-events-none overflow-hidden select-none"
        >

          <p
            className="whitespace-nowrap text-center text-[16vw] font-semibold leading-[0.85] tracking-[-0.075em] text-transparent 2xl:text-[220px]"
            style={{
              WebkitTextStroke:
                '1px rgba(195,208,220,0.12)',
              background:
                'linear-gradient(180deg, rgba(195,208,220,0.07), transparent)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
            }}
          >

            VEGAMITRA

          </p>

        </div>

        {/* Bottom footer */}

        <div className="flex flex-col gap-6 border-t border-white/10 py-7 md:flex-row md:items-center md:justify-between">

          <div>

            <p className="text-xs leading-relaxed text-paper/45">

              © {year} Vegamitra Technologies.
              All rights reserved.

            </p>

            <p className="mt-2 text-[10px] uppercase tracking-widest text-paper/25">

              Designed for a connected future.

            </p>

          </div>

          {/* Legal links - activate after pages are created */}

          <div className="flex flex-wrap items-center gap-5">

            <Link href="/privacy-policy" className="text-xs text-paper/60 transition-colors hover:text-signal">Privacy Policy</Link>

            <Link href="/terms-and-conditions" className="text-xs text-paper/60 transition-colors hover:text-signal">Terms & Conditions</Link>

            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new Event('vegamitra-privacy-settings')
                )
              }
              className="text-xs text-paper/60 transition-colors hover:text-signal"
            >
              Privacy Settings
            </button>


          </div>

          {/* Back to top */}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group flex w-fit items-center gap-3 text-xs text-paper/50 transition-colors hover:text-signal"
          >

            Back to top

            <span className="flex size-11 items-center justify-center rounded-full border border-signal/25 bg-signal/5 text-signal transition-all duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-ink group-hover:shadow-[0_0_20px_rgba(56,217,245,0.2)]">

              <ArrowUp className="size-5 transition-transform group-hover:-translate-y-0.5" />

            </span>

          </button>

        </div>

      </div>

    </footer>
  )
}

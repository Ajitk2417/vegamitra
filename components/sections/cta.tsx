
'use client'

import { trackEvent } from '@/lib/analytics'
import Turnstile from '@/components/turnstile'
import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  MessageCircle,
  Globe2,
  ShieldCheck,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'
import { Reveal } from '@/components/motion-primitives'

const EMAIL = 'hello@vegamitra.com'

const WHATSAPP =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ''

const SERVICES = [
  'Managed IT Services',
  'IT Infrastructure',
  'Cybersecurity',
  'Printer & Document Solutions',
  'Web & Software Development',
  'Cloud & DevOps',
  'AI & Automation',
  'AMC & Technical Support',
  'Other Requirements',
]

const BUDGETS = [
  'Below ₹10,000',
  '₹10,000 - ₹50,000',
  '₹50,000 - ₹1,00,000',
  '₹1,00,000 - ₹5,00,000',
  'Above ₹5,00,000',
  'Need consultation',
]

const INITIAL_FORM = {
  name: '',
  company: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  message: '',
  website: '',
}

const INPUT_CLASS =
  'w-full rounded-xl border border-white/10 bg-[#101e2b] px-4 py-3.5 text-sm text-paper outline-none transition-all placeholder:text-paper/25 focus:border-signal/60 focus:ring-2 focus:ring-signal/10'

const LABEL_CLASS =
  'mb-2 block text-xs font-medium tracking-wide text-paper/70'

const LINES = Array.from(
  { length: 9 },
  (_, i) => i,
)

function CtaLines() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      {LINES.map((i) => {
        const y = 120 + i * 70

        const path =
          `M-40 ${y} C 360 ${y - 80 + i * 6}, 760 ${y + 90 - i * 8}, 1480 ${y - 30}`

        return (
          <g key={i}>
            <path
              d={path}
              stroke="#38D9F5"
              strokeOpacity={0.06}
            />

            <path
              d={path}
              stroke="#38D9F5"
              strokeOpacity={0.35}
              pathLength={1}
              strokeDasharray="0.08 0.92"
              className="animate-draw motion-reduce:animate-none"
              style={{
                animationDuration: `${10 + i * 1.3}s`,
                animationDelay: `${-i * 1.7}s`,
              }}
            />
          </g>
        )
      })}
    </svg>
  )
}

export function Cta() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [privacyConsent, setPrivacyConsent] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileReset, setTurnstileReset] = useState(0)

  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle')

  const [feedback, setFeedback] = useState('')

  function updateField(
    field: keyof typeof INITIAL_FORM,
    value: string,
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    if (status === 'loading') return

    if (!privacyConsent) {
      setStatus('error')
      setFeedback('Please provide privacy consent before submitting.')
      return
    }

    if (!turnstileToken) {
      setStatus('error')
      setFeedback('Please complete the security verification.')
      return
    }

    setStatus('loading')
    setFeedback('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...form,
          privacyConsent,
          turnstileToken,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.error || 'Unable to submit enquiry.',
        )
      }

      setStatus('success')

      trackEvent('generate_lead', {
        method: 'contact_form',
        section: 'contact',
      })

      setFeedback(
        'Thank you for contacting Vegamitra. Your enquiry has been received.',
      )

      setForm(INITIAL_FORM)
      setPrivacyConsent(false)

    } catch (error) {

      setStatus('error')

      setFeedback(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.',
      )

    } finally {
      setTurnstileToken('')
      setTurnstileReset((value) => value + 1)
    }
  }

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t border-white/10 py-24 md:py-32"
      style={{
        background:
          'linear-gradient(145deg, #101e2b, #142331 50%, #183744)',
      }}
    >

      {/* Animated background */}

      <CtaLines />

      <div
        aria-hidden="true"
        className="grid-bg pointer-events-none absolute inset-0 opacity-25"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 80% 20%, rgba(56,217,245,0.12), transparent 60%)',
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">

        {/* Section heading */}

        <Reveal>

          <p className="eyebrow flex items-center gap-3 text-signal">

            <span className="size-2 rounded-full bg-signal shadow-[0_0_12px_#38d9f5]" />

            08 / Contact Vegamitra

          </p>

          <h2 className="mt-8 max-w-5xl text-5xl font-medium leading-[1.05] tracking-[-0.05em] text-paper md:text-7xl lg:text-8xl">

            Let&apos;s build the

            <br />

            <span className="text-signal">
              future together.
            </span>

          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/60 md:text-lg">

            Your challenges. Our expertise. One conversation.
            Tell us about your technology requirements and
            explore how Vegamitra can support your business.

          </p>

        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">

          {/* Enquiry form */}

          <Reveal className="lg:col-span-8">

            <div
              className="relative overflow-hidden rounded-3xl border border-signal/20 p-6 md:p-10"
              style={{
                background:
                  'linear-gradient(145deg, #203746, #152633)',
              }}
            >

              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal to-transparent" />

              <div className="mb-8">

                <div className="mb-5 flex size-12 items-center justify-center rounded-xl border border-signal/20 bg-signal/5">

                  <Send className="size-6 text-signal" />

                </div>

                <h3 className="text-3xl font-semibold tracking-tight text-paper">

                  Start your project

                </h3>

                <p className="mt-3 text-sm text-paper/50">

                  Fill in the details below to discuss your
                  requirements with us.

                </p>

              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                  <div>

                    <label
                      htmlFor="contact-name"
                      className={LABEL_CLASS}
                    >
                      Full name *
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={100}
                      value={form.name}
                      onChange={(e) =>
                        updateField('name', e.target.value)
                      }
                      placeholder="Your full name"
                      className={INPUT_CLASS}
                    />

                  </div>

                  <div>

                    <label
                      htmlFor="contact-company"
                      className={LABEL_CLASS}
                    >
                      Company name
                    </label>

                    <input
                      id="contact-company"
                      type="text"
                      autoComplete="organization"
                      maxLength={150}
                      value={form.company}
                      onChange={(e) =>
                        updateField('company', e.target.value)
                      }
                      placeholder="Your organization"
                      className={INPUT_CLASS}
                    />

                  </div>

                  <div>

                    <label
                      htmlFor="contact-email"
                      className={LABEL_CLASS}
                    >
                      Email address *
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      value={form.email}
                      onChange={(e) =>
                        updateField('email', e.target.value)
                      }
                      placeholder="you@company.com"
                      className={INPUT_CLASS}
                    />

                  </div>

                  <div>

                    <label
                      htmlFor="contact-phone"
                      className={LABEL_CLASS}
                    >
                      Phone number *
                    </label>

                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      maxLength={25}
                      value={form.phone}
                      onChange={(e) =>
                        updateField('phone', e.target.value)
                      }
                      placeholder="+91 98765 43210"
                      className={INPUT_CLASS}
                    />

                  </div>

                  <div>

                    <label
                      htmlFor="contact-service"
                      className={LABEL_CLASS}
                    >
                      Required service *
                    </label>

                    <select
                      id="contact-service"
                      required
                      value={form.service}
                      onChange={(e) =>
                        updateField('service', e.target.value)
                      }
                      className={INPUT_CLASS}
                    >

                      <option value="">
                        Select your service
                      </option>

                      {SERVICES.map((service) => (

                        <option
                          key={service}
                          value={service}
                        >
                          {service}
                        </option>

                      ))}

                    </select>

                  </div>

                  <div>

                    <label
                      htmlFor="contact-budget"
                      className={LABEL_CLASS}
                    >
                      Estimated budget
                    </label>

                    <select
                      id="contact-budget"
                      value={form.budget}
                      onChange={(e) =>
                        updateField('budget', e.target.value)
                      }
                      className={INPUT_CLASS}
                    >

                      <option value="">
                        Select budget range
                      </option>

                      {BUDGETS.map((budget) => (

                        <option
                          key={budget}
                          value={budget}
                        >
                          {budget}
                        </option>

                      ))}

                    </select>

                  </div>

                </div>

                {/* Project requirements */}

                <div>

                  <label
                    htmlFor="contact-message"
                    className={LABEL_CLASS}
                  >
                    Project requirements *
                  </label>

                  <textarea
                    id="contact-message"
                    required
                    minLength={10}
                    maxLength={3000}
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      updateField('message', e.target.value)
                    }
                    placeholder="Tell us about your business, project or technology challenge..."
                    className={`${INPUT_CLASS} resize-y`}
                  />

                  <p className="mt-2 text-right text-xs text-paper/30">

                    {form.message.length} / 3000

                  </p>

                </div>

                {/* Basic spam honeypot */}

                <div
                  aria-hidden="true"
                  className="absolute left-[-9999px]"
                >

                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) =>
                      updateField('website', e.target.value)
                    }
                  />

                </div>

                {/* Privacy information */}

                <div className="rounded-xl border border-signal/15 bg-signal/[0.025] p-4">

                  <div className="mb-4 flex items-center gap-3">
                    <ShieldCheck
                      className="size-5 shrink-0 text-signal"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-signal">
                      Privacy &amp; Data Protection
                    </span>
                  </div>

                  <div className="flex items-start gap-3">

                    <input
                      id="privacy-consent"
                      name="privacyConsent"
                      type="checkbox"
                      required
                      checked={privacyConsent}
                      onChange={(e) =>
                        setPrivacyConsent(e.target.checked)
                      }
                      className="mt-1 size-4 shrink-0 cursor-pointer accent-[#38D9F5]"
                    />

                    <div className="text-xs leading-relaxed text-paper/75">

                      <label
                        htmlFor="privacy-consent"
                        className="cursor-pointer"
                      >
                        I consent to Vegamitra Technologies
                        processing my submitted information
                        to respond to my business enquiry,
                        as described in the Privacy Policy.
                      </label>

                      {' '}

                      <Link
                        href="/privacy-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-signal underline underline-offset-4"
                      >
                        Read Privacy Policy (opens in a new tab)
                      </Link>

                    </div>

                  </div>

                  <p className="mt-3 pl-7 text-xs leading-relaxed text-paper/60">
                    Your information will be used to respond
                    to your business enquiry.
                  </p>

                </div>

                <Turnstile
                  key={turnstileReset}
                  onVerify={setTurnstileToken}
                />

                {/* Submit button */}

                <button
                  type="submit"
                  disabled={status === 'loading' || !turnstileToken}
                  className="group flex w-full items-center justify-center gap-4 rounded-xl bg-signal px-6 py-4 text-sm font-semibold text-ink transition-all duration-300 hover:shadow-[0_0_30px_rgba(56,217,245,0.25)] disabled:cursor-not-allowed disabled:opacity-60"
                >

                  {status === 'loading' ? (

                    <>

                      <Loader2 className="size-5 animate-spin" />

                      Submitting enquiry...

                    </>

                  ) : (

                    <>

                      Submit project enquiry

                      <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />

                    </>

                  )}

                </button>

                {/* Submission feedback */}

                {status === 'success' && (

                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-4 text-sm text-emerald-300"
                  >

                    <CheckCircle2 className="size-5 shrink-0" />

                    {feedback}

                  </div>

                )}

                {status === 'error' && (

                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-300"
                  >

                    <AlertCircle className="size-5 shrink-0" />

                    {feedback}

                  </div>

                )}

              </form>

            </div>

          </Reveal>

          {/* Contact information */}

          <Reveal
            delay={0.1}
            className="flex flex-col gap-5 lg:col-span-4"
          >

            {/* Email card */}

            <a
              href={`mailto:${EMAIL}`}
              className="group rounded-2xl border border-white/10 bg-[#1c3443] p-6 transition-all hover:border-signal/50"
            >

              <div className="flex items-center justify-between">

                <div className="flex size-12 items-center justify-center rounded-xl border border-signal/20 bg-signal/5">

                  <Mail className="size-6 text-signal" />

                </div>

                <ArrowUpRight className="size-5 text-paper/30 transition-colors group-hover:text-signal" />

              </div>

              <h3 className="mt-6 text-xl font-semibold text-paper">

                Business enquiries

              </h3>

              <p className="mt-3 text-sm text-paper/50">

                Connect with us regarding your business
                and technology requirements.

              </p>

              <p className="mt-5 break-all text-sm font-medium text-signal">

                {EMAIL}

              </p>

            </a>

            {/* WhatsApp card */}

            <div className="rounded-2xl border border-white/10 bg-[#1c3443] p-6">

              <div className="flex size-12 items-center justify-center rounded-xl border border-signal/20 bg-signal/5">

                <MessageCircle className="size-6 text-signal" />

              </div>

              <h3 className="mt-6 text-xl font-semibold text-paper">

                WhatsApp connect

              </h3>

              <p className="mt-3 text-sm leading-relaxed text-paper/50">

                Discuss your requirements through direct
                business communication.

              </p>

              {WHATSAPP ? (

                <a
                  onClick={() => trackEvent('whatsapp_click', { section: 'contact' })}
                  href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
                    'Hello Vegamitra, I would like to discuss a technology requirement.',
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-3 text-sm font-medium text-signal"
                >

                  Start conversation

                  <ArrowUpRight className="size-4" />

                </a>

              ) : (

                <p className="mt-5 text-xs text-paper/40">

                  WhatsApp contact coming soon.

                </p>

              )}

            </div>

            {/* Location card */}

            <div className="rounded-2xl border border-white/10 bg-[#1c3443] p-6">

              <div className="flex size-12 items-center justify-center rounded-xl border border-signal/20 bg-signal/5">

                <Globe2 className="size-6 text-signal" />

              </div>

              <h3 className="mt-6 text-xl font-semibold text-paper">

                Based in India

              </h3>

              <p className="mt-3 text-sm leading-relaxed text-paper/50">

                Technology solutions designed for modern
                businesses and evolving digital environments.

              </p>

              <a
                href="#services"
                className="mt-5 inline-flex items-center gap-3 text-sm font-medium text-signal"
              >

                Explore our services

                <ArrowRight className="size-4" />

              </a>

            </div>

            {/* Brand statement */}

            <div className="rounded-2xl border border-signal/15 bg-[#10232f]/80 p-6">

              <p className="eyebrow text-signal">

                VEGAMITRA TECHNOLOGIES

              </p>

              <p className="mt-4 text-2xl font-medium tracking-tight text-paper">

                Your vision.

                <br />

                Our technology.

              </p>

            </div>

          </Reveal>

        </div>

      </div>

    </section>
  )
}

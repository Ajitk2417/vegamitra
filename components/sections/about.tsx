
'use client'

import {
  ArrowUpRight,
  Eye,
  Target,
  ShieldCheck,
  Globe2,
  Cpu,
  CheckCircle2,
} from 'lucide-react'

import Link from 'next/link'
import { IndiaMap } from '@/components/india-map'
import { Reveal } from '@/components/motion-primitives'
import { SectionHeader } from '@/components/site-ui'

const CAPABILITIES = [
  'IT Support',
  'Infrastructure',
  'Cybersecurity',
  'Digital Development',
  'Emerging Tech',
]

const VALUES = [
  {
    number: '01',
    title: 'Our Vision',
    subtitle: 'Technology made simpler',
    desc: 'To make reliable, intelligent and modern technology accessible to businesses, enabling them to grow with confidence.',
    Icon: Eye,
  },
  {
    number: '02',
    title: 'Our Mission',
    subtitle: 'Deliver meaningful solutions',
    desc: 'To connect technical expertise, innovation and dependable support into practical solutions that create real business value.',
    Icon: Target,
  },
  {
    number: '03',
    title: 'Our Core Values',
    subtitle: 'Trust. Quality. Innovation.',
    desc: 'To approach every challenge with integrity, accountability, continuous improvement and a commitment to quality.',
    Icon: ShieldCheck,
  },
]

export function About() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden border-t border-white/10 py-24 md:py-32"
      style={{
        background:
          'linear-gradient(145deg, #142331 0%, #183340 50%, #101e2b 100%)',
      }}
    >

      {/* Background effects */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="grid-bg absolute inset-0 opacity-25" />

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 85% 25%, rgba(56,217,245,0.12), transparent 55%)',
          }}
        />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/50 to-transparent" />

        <div className="absolute -right-40 top-20 size-[600px] rounded-full border border-signal/5" />

        <div className="absolute -right-20 top-40 size-[400px] rounded-full border border-signal/10" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">

        {/* Main company introduction */}

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">

          <div className="flex flex-col gap-8 lg:col-span-6">

            <SectionHeader
              index="04"
              label="Who we are"
              title="Built to make technology simpler."
            />

            <Reveal delay={0.1}>

              <div className="flex items-center gap-3">

                <span className="h-px w-10 bg-signal" />

                <p className="text-lg font-medium tracking-tight text-signal md:text-xl">
                  Your vision. Our technology.
                </p>

              </div>

            </Reveal>

            <Reveal delay={0.15}>

              <div className="space-y-5">

                <p className="max-w-xl text-pretty text-lg leading-relaxed text-paper/75">
                  Vegamitra Technologies brings together IT
                  support, infrastructure, cybersecurity,
                  digital development and emerging technologies
                  under one technology partner.
                </p>

                <p className="max-w-xl text-pretty text-base leading-relaxed text-paper/55">
                  Our approach is built around understanding
                  business challenges and delivering practical,
                  reliable and scalable technology solutions
                  designed for a connected digital future.
                </p>

              </div>

            </Reveal>

            {/* Company capabilities */}

            <Reveal delay={0.2}>

              <div className="border-t border-white/10 pt-6">

                <p className="eyebrow mb-5 text-signal">
                  Our technology expertise
                </p>

                <ul className="flex flex-wrap gap-2">

                  {CAPABILITIES.map((capability) => (

                    <li
                      key={capability}
                      className="flex items-center gap-2 rounded-full border border-signal/20 bg-signal/[0.035] px-4 py-2.5 text-xs text-paper/75 transition-all duration-300 hover:border-signal/60 hover:bg-signal/10"
                    >

                      <CheckCircle2 className="size-3.5 text-signal" />

                      {capability}

                    </li>

                  ))}

                </ul>

              </div>

            </Reveal>

            <Reveal delay={0.25}>

              <Link
                href="#contact"
                className="inline-flex items-center gap-4 rounded-full border border-signal/40 px-6 py-3.5 text-sm font-medium text-signal transition-all duration-300 hover:bg-signal hover:text-ink"
              >
                Connect with Vegamitra

                <ArrowUpRight className="size-4" />

              </Link>

            </Reveal>

          </div>

          {/* India technology network */}

          <Reveal
            delay={0.15}
            className="lg:col-span-6"
          >

            <div
              className="group relative overflow-hidden rounded-3xl border border-signal/20 p-5 transition-all duration-700 hover:border-signal/50 md:p-8"
              style={{
                background:
                  'linear-gradient(145deg, #203b4a, #10232f)',
              }}
            >

              <div
                aria-hidden="true"
                className="grid-bg-fine pointer-events-none absolute inset-0 opacity-40"
              />

              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/70 to-transparent" />

              {/* Map heading */}

              <div className="relative flex items-center justify-between gap-4">

                <div className="flex items-center gap-3">

                  <div className="flex size-10 items-center justify-center rounded-xl border border-signal/20 bg-signal/5">

                    <Globe2 className="size-5 text-signal" />

                  </div>

                  <div>

                    <p className="eyebrow text-signal">
                      Technology without boundaries
                    </p>

                    <p className="mt-1 text-xs text-paper/50">
                      India
                    </p>

                  </div>

                </div>

                <span className="relative flex size-2.5 shrink-0">

                  <span className="absolute size-full animate-ping rounded-full bg-signal opacity-40" />

                  <span className="relative size-2.5 rounded-full bg-signal" />

                </span>

              </div>

              {/* Original animated India map */}

              <div className="relative mx-auto my-8 max-w-[400px]">

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(56,217,245,0.12), transparent 70%)',
                  }}
                />

                <IndiaMap className="relative h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]" />

              </div>

              {/* Map information */}

              <div className="relative border-t border-white/10 pt-6">

                <div className="flex items-center justify-between gap-4">

                  <div>

                    <p className="text-xl font-semibold tracking-tight text-paper md:text-2xl">
                      Based in India.
                    </p>

                    <p className="mt-2 text-sm text-paper/55">
                      Built for modern businesses.
                    </p>

                  </div>

                  <div className="flex size-12 items-center justify-center rounded-xl border border-signal/30 bg-signal/5">

                    <span className="font-mono text-lg text-signal">
                      IN
                    </span>

                  </div>

                </div>

              </div>

            </div>

          </Reveal>

        </div>

        {/* Vision, mission and values */}

        <div className="mt-20 md:mt-28">

          <Reveal>

            <div className="mb-8 flex items-center gap-4">

              <span className="eyebrow shrink-0 text-signal">
                What drives us
              </span>

              <span className="h-px flex-1 bg-gradient-to-r from-signal/30 to-transparent" />

            </div>

          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

            {VALUES.map(
              ({ number, title, subtitle, desc, Icon }, i) => (

                <Reveal
                  key={title}
                  delay={i * 0.1}
                  className="h-full"
                >

                  <article
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-signal/50 hover:shadow-[0_0_35px_rgba(56,217,245,0.08)]"
                    style={{
                      background:
                        'linear-gradient(145deg, #203746, #162936)',
                    }}
                  >

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background:
                          'radial-gradient(ellipse at top left, rgba(56,217,245,0.12), transparent 65%)',
                      }}
                    />

                    <div className="relative flex items-center justify-between">

                      <div className="flex size-14 items-center justify-center rounded-2xl border border-signal/25 bg-signal/5 transition-all duration-500 group-hover:bg-signal/15">

                        <Icon
                          strokeWidth={1.5}
                          className="size-7 text-signal"
                        />

                      </div>

                      <span className="font-mono text-sm text-signal/60">
                        {number}
                      </span>

                    </div>

                    <div className="relative mt-8">

                      <h3 className="text-2xl font-semibold tracking-tight text-paper">
                        {title}
                      </h3>

                      <p className="mt-3 text-sm font-medium text-signal">
                        {subtitle}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-paper/60">
                        {desc}
                      </p>

                    </div>

                    <div className="relative mt-auto pt-8">

                      <div className="h-px bg-gradient-to-r from-signal/40 to-transparent" />

                    </div>

                  </article>

                </Reveal>

              ),
            )}

          </div>

        </div>

        {/* Corporate identity banner */}

        <Reveal delay={0.15}>

          <div className="relative mt-14 overflow-hidden rounded-2xl border border-signal/20 bg-[#183643] p-7 md:p-10">

            <div
              aria-hidden="true"
              className="grid-bg-fine pointer-events-none absolute inset-0 opacity-30"
            />

            <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-signal/25 bg-signal/5">

                  <Cpu
                    strokeWidth={1.25}
                    className="size-8 text-signal"
                  />

                </div>

                <div>

                  <p className="eyebrow mb-3 text-signal">
                    Vegamitra Technologies
                  </p>

                  <h3 className="text-2xl font-medium tracking-tight text-paper md:text-3xl">
                    Building technology. Building trust.
                  </h3>

                  <p className="mt-3 text-sm text-paper/60">
                    Your partner in technology and digital growth.
                  </p>

                </div>

              </div>

              <Link
                href="#contact"
                className="inline-flex shrink-0 items-center justify-center gap-4 rounded-full bg-signal px-6 py-4 text-sm font-semibold text-ink transition-all duration-300 hover:shadow-[0_0_30px_rgba(56,217,245,0.25)]"
              >

                Connect with us

                <ArrowUpRight className="size-4" />

              </Link>

            </div>

          </div>

        </Reveal>

      </div>

    </section>
  )
}


'use client'

import { motion, useReducedMotion } from 'motion/react'
import {
  Infinity as InfinityIcon,
  ShieldCheck,
  Wrench,
  Zap,
  Layers3,
  TrendingUp,
  ArrowUpRight,
  Quote,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react'
import Link from 'next/link'
import { Reveal, SplitHeading } from '@/components/motion-primitives'
import { SectionHeader } from '@/components/site-ui'

const POINTS: {
  title: string
  desc: string
  tag: string
  Icon: LucideIcon
}[] = [
  {
    title: 'Practical Expertise',
    desc: 'Hands-on technical knowledge across IT support, infrastructure, security and software, applied to real business requirements.',
    tag: 'Engineering driven',
    Icon: Wrench,
  },
  {
    title: 'Responsive Support',
    desc: 'Clear communication, structured troubleshooting and effective technical assistance, on-site or remote.',
    tag: 'Customer focused',
    Icon: Zap,
  },
  {
    title: 'Security First',
    desc: 'Security-conscious configuration, system hardening and responsible technology management.',
    tag: 'Protection by design',
    Icon: ShieldCheck,
  },
  {
    title: 'Long-Term Partnership',
    desc: 'A technology partnership focused on maintenance, continuous improvement and evolving business requirements.',
    tag: 'Built for continuity',
    Icon: InfinityIcon,
  },
  {
    title: 'Business Value',
    desc: 'Practical and cost-conscious technology solutions aligned with your operational needs and business objectives.',
    tag: 'Value oriented',
    Icon: TrendingUp,
  },
  {
    title: 'Integrated Solutions',
    desc: 'Multiple technology capabilities under one partner, connecting infrastructure, software, security and automation.',
    tag: 'Connected capabilities',
    Icon: Layers3,
  },
]

const COMMITMENTS = [
  'Transparent communication',
  'Business-focused solutions',
  'Responsible technology practices',
  'Continuous improvement',
]

export function Why() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="why"
      className="relative isolate overflow-hidden border-t border-white/10 py-24 md:py-32"
      style={{
        background:
          'linear-gradient(145deg, #101e2b 0%, #142331 50%, #183744 100%)',
      }}
    >

      {/* Background effects */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >

        <div className="grid-bg absolute inset-0 opacity-20" />

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 85% 20%, rgba(56,217,245,0.09), transparent 50%)',
          }}
        />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/50 to-transparent" />

        <div className="absolute -right-40 top-20 size-[500px] rounded-full border border-signal/5" />

        <div className="absolute -right-20 top-40 size-[340px] rounded-full border border-signal/5" />

      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">

        {/* Section heading */}

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">

          <SectionHeader
            index="07"
            label="Why Vegamitra"
            title="Beyond technology. Built on trust."
          />

          <Reveal className="max-w-sm">

            <p className="text-sm leading-relaxed text-paper/60 md:text-base">
              One technology partner. Multiple capabilities.
              Our approach combines practical expertise,
              responsible engineering and a commitment to
              long-term business value.
            </p>

          </Reveal>

        </div>

        {/* Premium advantage cards */}

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-20 lg:grid-cols-3 lg:gap-6">

          {POINTS.map(({ title, desc, tag, Icon }, i) => (

            <motion.li
              key={title}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 25 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: reduceMotion ? 0 : i * 0.08,
              }}
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -6 }
              }
              className="group relative flex min-h-[290px] flex-col overflow-hidden rounded-2xl border border-white/10 p-6 transition-colors duration-500 hover:border-signal/50 md:p-8"
              style={{
                background:
                  'linear-gradient(145deg, #203746, #152633)',
              }}
            >

              {/* Card glow */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(ellipse at top right, rgba(56,217,245,0.12), transparent 65%)',
                }}
              />

              <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-signal to-transparent transition-transform duration-700 group-hover:scale-x-100" />

              {/* Icon and number */}

              <div className="relative flex items-start justify-between">

                <div className="flex size-14 items-center justify-center rounded-2xl border border-signal/20 bg-signal/5 transition-all duration-500 group-hover:border-signal/60 group-hover:bg-signal/10 group-hover:shadow-[0_0_25px_rgba(56,217,245,0.15)]">

                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-7 text-signal transition-transform duration-500 group-hover:scale-110"
                  />

                </div>

                <span
                  aria-hidden="true"
                  className="text-5xl font-medium leading-none tracking-[-0.07em] text-paper/10 transition-colors duration-500 group-hover:text-signal/30"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

              </div>

              {/* Card content */}

              <div className="relative mt-8">

                <h3 className="text-2xl font-semibold tracking-[-0.035em] text-paper transition-colors duration-300 group-hover:text-signal">
                  {title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-paper/60">
                  {desc}
                </p>

              </div>

              {/* Bottom label */}

              <div className="relative mt-auto pt-6">

                <div className="flex items-center gap-2 border-t border-white/10 pt-4">

                  <span className="size-1.5 rounded-full bg-signal shadow-[0_0_8px_#38d9f5]" />

                  <span className="font-mono text-[10px] uppercase tracking-wider text-signal/80">
                    {tag}
                  </span>

                </div>

              </div>

            </motion.li>

          ))}

        </ul>

        {/* Vegamitra principle */}

        <Reveal className="relative mt-16 overflow-hidden rounded-3xl border border-signal/20 p-7 md:mt-24 md:p-12 lg:p-16">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(120deg, #203b4a, #16303e 50%, #142633)',
            }}
          />

          <div className="grid-bg-fine pointer-events-none absolute inset-0 opacity-25" />

          <div className="pointer-events-none absolute -right-20 -top-32 size-96 rounded-full border border-signal/10" />

          <div className="pointer-events-none absolute -right-10 -top-20 size-72 rounded-full border border-signal/10" />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">

            {/* Principle statement */}

            <div className="lg:col-span-8">

              <Quote
                aria-hidden="true"
                className="mb-6 size-12 text-signal"
                strokeWidth={1.2}
              />

              <p className="eyebrow mb-6 text-signal">
                The Vegamitra principle
              </p>

              <SplitHeading
                as="h3"
                text="Technology should work for your business—not become another problem to manage."
                className="text-balance text-3xl font-medium leading-[1.1] tracking-[-0.04em] text-paper md:text-5xl"
              />

              <div className="mt-8 h-px w-20 bg-gradient-to-r from-signal to-transparent" />

              <p className="mt-5 text-sm tracking-wide text-paper/50">
                VEGAMITRA TECHNOLOGIES
              </p>

            </div>

            {/* Commitments */}

            <div className="flex flex-col justify-center border-t border-white/10 pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">

              <p className="eyebrow mb-6 text-signal">
                Our commitment
              </p>

              <ul className="space-y-5">

                {COMMITMENTS.map((item) => (

                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm leading-relaxed text-paper/75"
                  >

                    <CheckCircle2
                      aria-hidden="true"
                      className="size-5 shrink-0 text-signal"
                      strokeWidth={1.5}
                    />

                    {item}

                  </li>

                ))}

              </ul>

            </div>

          </div>

        </Reveal>

        {/* Partnership CTA */}

        <Reveal className="mt-16 flex flex-col items-center justify-between gap-8 border-t border-white/10 pt-10 lg:flex-row">

          <div className="text-center lg:text-left">

            <p className="eyebrow mb-4 text-signal">
              Build with confidence
            </p>

            <h3 className="text-3xl font-medium tracking-[-0.04em] text-paper md:text-4xl">
              Your business. Our commitment.
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-paper/60">
              Discover how Vegamitra can support your
              technology journey.
            </p>

          </div>

          <Link
            href="#contact"
            className="group inline-flex shrink-0 items-center justify-center gap-5 rounded-full bg-signal px-7 py-4 text-sm font-semibold text-ink transition-all duration-300 hover:shadow-[0_0_30px_rgba(56,217,245,0.30)]"
          >

            Partner with Vegamitra

            <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />

          </Link>

        </Reveal>

      </div>

    </section>
  )
}

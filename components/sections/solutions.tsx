
'use client'

import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { Reveal, Tilt } from '@/components/motion-primitives'
import { SectionHeader } from '@/components/site-ui'
import { cn } from '@/lib/utils'

import {
  CycleVisual,
  GridVisual,
  NeuralVisual,
  RadarVisual,
  ShieldVisual,
  TransformVisual,
} from '@/components/solution-visuals'

const SOLUTIONS = [
  {
    title: 'Business IT',
    category: 'Business systems',
    desc: 'Everyday systems, devices and users—kept running smoothly.',
    tags: ['IT Operations', 'Device Management', 'Helpdesk'],
    Visual: GridVisual,
    wide: true,
  },
  {
    title: 'Enterprise Support',
    category: 'Enterprise operations',
    desc: 'Structured, responsive support for larger teams and sites.',
    tags: ['Support', 'Monitoring'],
    Visual: RadarVisual,
    wide: false,
  },
  {
    title: 'Cybersecurity',
    category: 'Digital protection',
    desc: 'Layered protection designed around how you actually work.',
    tags: ['Security', 'Risk Management'],
    Visual: ShieldVisual,
    wide: false,
  },
  {
    title: 'Digital Transformation',
    category: 'Digital innovation',
    desc: 'Modernise legacy processes into connected digital platforms.',
    tags: ['Modernisation', 'Integration', 'Digital Platforms'],
    Visual: TransformVisual,
    wide: true,
  },
  {
    title: 'AI & Automation',
    category: 'Intelligent systems',
    desc: 'Intelligent workflows that remove repetitive manual effort.',
    tags: ['Artificial Intelligence', 'Automation', 'Workflows'],
    Visual: NeuralVisual,
    wide: true,
  },
  {
    title: 'Technology AMC',
    category: 'Technology lifecycle',
    desc: 'Preventive care and predictable long-term coverage.',
    tags: ['Maintenance', 'Reliability'],
    Visual: CycleVisual,
    wide: false,
  },
]

export function Solutions() {
  return (
    <section
      id="solutions"
      className="relative isolate overflow-hidden py-24 md:py-32"
      style={{
        background:
          'linear-gradient(145deg, #122331 0%, #142b38 50%, #101f2d 100%)',
      }}
    >
      {/* Background architecture */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="grid-bg absolute inset-0 opacity-30" />

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 80% 20%, rgba(54,211,235,0.10), transparent 55%)',
          }}
        />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/40 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-signal/30 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">

        {/* Section header */}

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

          <SectionHeader
            index="03"
            label="Intelligent solutions"
            title="Built around your business."
          />

          <div className="flex items-center gap-3 pb-2">

            <span className="relative flex size-2">
              <span className="absolute size-full animate-ping rounded-full bg-signal opacity-40" />
              <span className="relative size-2 rounded-full bg-signal" />
            </span>

            <span className="eyebrow text-paper/60">
              06 / Integrated solutions
            </span>

          </div>
        </div>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/65 md:text-lg">
          Connected technology. Intelligent solutions.
          Real business impact.
        </p>

        {/* Bento grid */}

        <ul className="mt-14 grid grid-cols-1 gap-5 md:mt-20 lg:grid-cols-3">

          {SOLUTIONS.map(
            ({ title, category, desc, tags, Visual, wide }, i) => (

              <li
                key={title}
                className={cn(
                  'min-w-0',
                  wide ? 'lg:col-span-2' : 'lg:col-span-1',
                )}
              >

                <Reveal
                  delay={(i % 3) * 0.08}
                  className="h-full"
                >

                  <Tilt
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 transition-all duration-500 hover:border-signal/50 hover:shadow-[0_0_40px_rgba(54,211,235,0.10)]"
                  >

                    {/* Glass background */}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(145deg, #203b4a 0%, #182d3b 55%, #142633 100%)',
                      }}
                    />

                    {/* Interactive spotlight */}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background:
                          'radial-gradient(450px circle at var(--mx,50%) var(--my,50%), rgba(54,211,235,0.15), transparent 65%)',
                      }}
                    />

                    {/* Top accent line */}

                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/50 to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="relative flex h-full flex-col p-6 md:p-8">

                      {/* Card label */}

                      <div className="flex items-center justify-between gap-4">

                        <div className="flex items-center gap-3">

                          <span className="font-mono text-xs text-signal">
                            {String(i + 1).padStart(2, '0')}
                          </span>

                          <span className="h-3 w-px bg-white/15" />

                          <span className="eyebrow text-paper/50">
                            {category}
                          </span>

                        </div>

                        <Link
                          href="#contact"
                          aria-label={`Discuss ${title}`}
                          className="flex size-10 shrink-0 items-center justify-center rounded-full border border-signal/20 bg-signal/5 text-signal transition-all duration-300 hover:bg-signal hover:text-ink"
                        >
                          <ArrowUpRight className="size-4" />
                        </Link>

                      </div>

                      {/* Technology visual */}

                      <div className="relative my-6 flex h-[210px] items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-[#10232f]/50 md:h-[250px]">

                        <div className="grid-bg-fine pointer-events-none absolute inset-0 opacity-60" />

                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              'radial-gradient(ellipse at center, rgba(54,211,235,0.09), transparent 70%)',
                          }}
                        />

                        <div className="absolute left-3 top-3 size-2 border-l border-t border-signal/60" />

                        <div className="absolute right-3 top-3 size-2 border-r border-t border-signal/60" />

                        <div className="absolute bottom-3 left-3 size-2 border-b border-l border-signal/60" />

                        <div className="absolute bottom-3 right-3 size-2 border-b border-r border-signal/60" />

                        <div className="relative aspect-[10/7] w-full max-w-[320px] text-paper transition-transform duration-700 group-hover:scale-105">
                          <Visual />
                        </div>

                        <span className="absolute bottom-3 right-7 font-mono text-[9px] tracking-widest text-signal/40">
                          VM / {String(i + 1).padStart(2, '0')}
                        </span>

                      </div>

                      {/* Solution information */}

                      <div className="relative mt-auto">

                        <h3 className="text-2xl font-semibold tracking-[-0.035em] text-paper transition-colors duration-300 group-hover:text-signal md:text-3xl">
                          {title}
                        </h3>

                        <p className="mt-3 max-w-lg text-pretty text-sm leading-relaxed text-paper/65 md:text-base">
                          {desc}
                        </p>

                        {/* Technology tags */}

                        <div className="mt-5 flex flex-wrap gap-2">

                          {tags.map((tag) => (

                            <span
                              key={tag}
                              className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10px] tracking-wide text-paper/65"
                            >
                              {tag}
                            </span>

                          ))}

                        </div>

                        {/* Solution CTA */}

                        <Link
                          href="#contact"
                          className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-xs font-medium tracking-wide text-signal transition-colors hover:text-paper"
                        >
                          Explore this solution

                          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />

                        </Link>

                      </div>

                    </div>

                  </Tilt>

                </Reveal>

              </li>

            ),
          )}

        </ul>

        {/* Bottom contact panel */}

        <div className="relative mt-14 overflow-hidden rounded-2xl border border-signal/20 bg-[#183340] p-7 md:p-10">

          <div
            aria-hidden="true"
            className="grid-bg-fine pointer-events-none absolute inset-0 opacity-30"
          />

          <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">

            <div>

              <p className="eyebrow mb-3 text-signal">
                Technology without complexity
              </p>

              <h3 className="text-2xl font-medium tracking-tight text-paper md:text-3xl">
                Different challenges. Connected solutions.
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-relaxed text-paper/60">
                Find the right technology solution for your business
                with Vegamitra Technologies.
              </p>

            </div>

            <Link
              href="#contact"
              className="inline-flex shrink-0 items-center justify-center gap-4 rounded-full bg-signal px-6 py-4 text-sm font-semibold text-ink transition-all duration-300 hover:shadow-[0_0_30px_rgba(54,211,235,0.30)]"
            >
              Find your solution
              <ArrowUpRight className="size-4" />
            </Link>

          </div>

        </div>

      </div>

    </section>
  )
}

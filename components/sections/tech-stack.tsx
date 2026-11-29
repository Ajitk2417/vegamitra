
'use client'

import { motion, useReducedMotion } from 'motion/react'
import {
  Monitor,
  Network,
  ShieldCheck,
  Cloud,
  Code2,
  BrainCircuit,
  Cpu,
  ArrowUpRight,
  Layers3,
} from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'
import { Reveal } from '@/components/motion-primitives'
import { cn } from '@/lib/utils'

const DOMAINS = [
  {
    id: '01',
    title: 'Operating Systems',
    icon: Monitor,
    technologies: ['Linux', 'Ubuntu', 'Windows'],
    description:
      'Reliable operating environments for modern business systems.',
  },
  {
    id: '02',
    title: 'Networking',
    icon: Network,
    technologies: ['Networking'],
    description:
      'Connected infrastructure for reliable business communication.',
  },
  {
    id: '03',
    title: 'Cybersecurity',
    icon: ShieldCheck,
    technologies: ['Cybersecurity'],
    description:
      'Security-focused practices for protecting digital infrastructure.',
  },
  {
    id: '04',
    title: 'Cloud & DevOps',
    icon: Cloud,
    technologies: ['Cloud', 'DevOps'],
    description:
      'Scalable environments and streamlined deployment workflows.',
  },
  {
    id: '05',
    title: 'Development',
    icon: Code2,
    technologies: ['React', 'Next.js', 'Node.js'],
    description:
      'Modern frameworks for responsive digital applications.',
  },
  {
    id: '06',
    title: 'AI & Automation',
    icon: BrainCircuit,
    technologies: ['AI', 'Automation', 'Python'],
    description:
      'Intelligent workflows that simplify repetitive business processes.',
  },
]

const POSITIONS = [
  { x: 170, y: 95 },
  { x: 120, y: 300 },
  { x: 170, y: 505 },
  { x: 830, y: 95 },
  { x: 880, y: 300 },
  { x: 830, y: 505 },
]

const STACK = DOMAINS.flatMap(
  (domain) => domain.technologies,
)

export function TechStack() {
  const [active, setActive] = useState<string | null>(null)
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="technology"
      aria-labelledby="stack-title"
      className="relative isolate overflow-hidden border-y border-white/10 py-24 md:py-32"
      style={{
        background:
          'linear-gradient(145deg, #101e2b, #142331 50%, #183744)',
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
              'radial-gradient(ellipse at center, rgba(56,217,245,0.09), transparent 65%)',
          }}
        />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/50 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">

        {/* Section heading */}

        <Reveal>

          <div className="flex items-center gap-3">

            <span className="size-2 rounded-full bg-signal shadow-[0_0_12px_#38d9f5]" />

            <p className="eyebrow text-signal">
              06 / Technology ecosystem
            </p>

          </div>

          <h2
            id="stack-title"
            className="mt-6 max-w-4xl text-4xl font-medium leading-tight tracking-[-0.045em] text-paper md:text-6xl lg:text-7xl"
          >
            Powered by modern{' '}
            <span className="text-signal">
              technology.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/60 md:text-lg">
            Connected platforms. Intelligent systems.
            Scalable solutions. Our technology ecosystem
            brings together modern tools and engineering
            practices.
          </p>

        </Reveal>

        {/* Technology ecosystem panel */}

        <div className="relative mt-14 overflow-hidden rounded-3xl border border-signal/15 bg-[#101e2b]/60 p-5 md:p-8">

          <div className="grid-bg-fine pointer-events-none absolute inset-0 opacity-25" />

          {/* Panel heading */}

          <div className="relative flex items-center justify-between border-b border-white/10 pb-5">

            <div className="flex items-center gap-3">

              <Layers3 className="size-5 text-signal" />

              <span className="eyebrow text-paper/70">
                Integrated technology network
              </span>

            </div>

            <span className="hidden font-mono text-[10px] tracking-widest text-signal sm:block">
              VM / TECH
            </span>

          </div>

          {/* Desktop network */}

          <div className="relative hidden aspect-[5/3] w-full lg:block">

            {/* Animated connection lines */}

            <svg
              viewBox="0 0 1000 600"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >

              {[100, 150, 210].map((radius) => (

                <circle
                  key={radius}
                  cx="500"
                  cy="300"
                  r={radius}
                  fill="none"
                  stroke="#38D9F5"
                  strokeOpacity="0.12"
                  strokeDasharray="5 9"
                />

              ))}

              {POSITIONS.map((position, index) => (

                <g key={index}>

                  <motion.line
                    x1="500"
                    y1="300"
                    x2={position.x}
                    y2={position.y}
                    stroke="#38D9F5"
                    strokeWidth={
                      active === DOMAINS[index].id
                        ? 2.5
                        : 1.2
                    }
                    strokeOpacity={
                      active === DOMAINS[index].id
                        ? 0.9
                        : 0.3
                    }
                    strokeDasharray="5 8"
                    animate={
                      reduceMotion
                        ? { strokeDashoffset: 0 }
                        : { strokeDashoffset: [0, -52] }
                    }
                    transition={{
                      duration: 3,
                      repeat: reduceMotion ? 0 : Infinity,
                      ease: 'linear',
                    }}
                  />

                  {!reduceMotion && (

                    <motion.circle
                      r="3.5"
                      fill="#38D9F5"
                      style={{
                        filter:
                          'drop-shadow(0 0 5px #38D9F5)',
                      }}
                      animate={{
                        cx: [500, position.x],
                        cy: [300, position.y],
                        opacity: [0, 1, 1, 0],
                      }}
                      transition={{
                        duration: 3,
                        delay: index * 0.45,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    />

                  )}

                </g>

              ))}

            </svg>

            {/* Central technology hub */}

            <div className="absolute left-1/2 top-1/2 flex size-44 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-signal/40 bg-[#142331] shadow-[0_0_65px_rgba(56,217,245,0.15)] xl:size-52">

              <motion.div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full border border-dashed border-signal/30"
                animate={{
                  rotate: reduceMotion ? 0 : 360,
                }}
                transition={{
                  duration: 35,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: 'linear',
                }}
              />

              <div className="absolute inset-3 rounded-full border border-white/10" />

              <Cpu
                className="mb-4 size-12 text-signal xl:size-14"
                strokeWidth={1.2}
              />

              <span className="text-lg font-semibold tracking-[0.15em] text-paper">
                VEGAMITRA
              </span>

              <span className="mt-2 font-mono text-[10px] tracking-[0.2em] text-signal">
                TECHNOLOGY HUB
              </span>

            </div>

            {/* Desktop technology nodes */}

            {DOMAINS.map((domain, index) => {

              const Icon = domain.icon
              const position = POSITIONS[index]

              return (

                <motion.button
                  key={domain.id}
                  type="button"
                  aria-pressed={active === domain.id}
                  onMouseEnter={() => setActive(domain.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(domain.id)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(domain.id)}
                  whileHover={
                    reduceMotion ? undefined : { scale: 1.04 }
                  }
                  className={cn(
                    'absolute flex w-[23%] -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-2xl border p-4 text-center transition-colors duration-300 xl:p-6',
                    active === domain.id
                      ? 'border-signal bg-[#203e4d] shadow-[0_0_25px_rgba(56,217,245,0.12)]'
                      : 'border-white/10 bg-[#1a303e]',
                  )}
                  style={{
                    left: `${position.x / 10}%`,
                    top: `${position.y / 6}%`,
                  }}
                >

                  <div className="mb-3 flex size-11 items-center justify-center rounded-xl border border-signal/20 bg-signal/5">

                    <Icon
                      className="size-6 text-signal"
                      strokeWidth={1.5}
                    />

                  </div>

                  <h3 className="text-sm font-semibold text-paper xl:text-base">
                    {domain.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-relaxed text-paper/60 xl:text-xs">
                    {domain.technologies.join(' · ')}
                  </p>

                </motion.button>

              )

            })}

          </div>

          {/* Mobile technology hub */}

          <div className="relative flex flex-col items-center py-10 lg:hidden">

            <div className="relative flex size-36 flex-col items-center justify-center rounded-full border border-signal/40 bg-[#142331] shadow-[0_0_40px_rgba(56,217,245,0.12)]">

              <motion.div
                aria-hidden="true"
                className="absolute -inset-2 rounded-full border border-dashed border-signal/30"
                animate={{
                  rotate: reduceMotion ? 0 : 360,
                }}
                transition={{
                  duration: 30,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: 'linear',
                }}
              />

              <Cpu
                className="mb-3 size-10 text-signal"
                strokeWidth={1.2}
              />

              <span className="text-sm font-semibold tracking-widest text-paper">
                VEGAMITRA
              </span>

              <span className="mt-2 font-mono text-[9px] tracking-wider text-signal">
                TECHNOLOGY HUB
              </span>

            </div>

            <div className="h-10 w-px bg-gradient-to-b from-signal to-signal/10" />

            <div className="grid w-full grid-cols-2 gap-3">

              {DOMAINS.map((domain) => {

                const Icon = domain.icon

                return (

                  <button
                    key={domain.id}
                    type="button"
                    aria-pressed={active === domain.id}
                    onClick={() =>
                      setActive(
                        active === domain.id
                          ? null
                          : domain.id,
                      )
                    }
                    className={cn(
                      'flex flex-col items-center rounded-xl border p-4 text-center transition-colors',
                      active === domain.id
                        ? 'border-signal bg-[#203e4d]'
                        : 'border-white/10 bg-[#1a303e]',
                    )}
                  >

                    <Icon
                      className="mb-3 size-7 text-signal"
                      strokeWidth={1.5}
                    />

                    <h3 className="text-xs font-semibold text-paper sm:text-sm">
                      {domain.title}
                    </h3>

                    <p className="mt-2 text-[10px] leading-relaxed text-paper/60 sm:text-xs">
                      {domain.technologies.join(' · ')}
                    </p>

                  </button>

                )

              })}

            </div>

          </div>

          {/* Interactive technology information */}

          <div
            aria-live="polite"
            className="relative flex min-h-24 flex-col justify-center rounded-xl border border-white/10 bg-[#142331]/80 p-5 text-center"
          >

            <p className="eyebrow text-signal">
              {DOMAINS.find(
                (domain) => domain.id === active,
              )?.title || 'Connected by design'}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-paper/60">

              {DOMAINS.find(
                (domain) => domain.id === active,
              )?.description ||
                'Explore a technology domain to discover its role in the Vegamitra ecosystem.'}

            </p>

          </div>

          {/* Ecosystem statistics */}

          <div className="relative mt-8 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-8 text-center">

            <div className="px-2">

              <p className="text-3xl font-medium text-signal md:text-5xl">
                {STACK.length}
              </p>

              <p className="mt-3 text-[10px] text-paper/50 md:text-sm">
                Technologies & practices
              </p>

            </div>

            <div className="px-2">

              <p className="text-3xl font-medium text-signal md:text-5xl">
                06
              </p>

              <p className="mt-3 text-[10px] text-paper/50 md:text-sm">
                Core domains
              </p>

            </div>

            <div className="px-2">

              <p className="text-3xl font-medium text-signal md:text-5xl">
                01
              </p>

              <p className="mt-3 text-[10px] text-paper/50 md:text-sm">
                Connected ecosystem
              </p>

            </div>

          </div>

        </div>

        {/* Technology marquee */}

        <div className="group mt-12 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">

          <div
            className={cn(
              'flex w-max group-hover:[animation-play-state:paused]',
              !reduceMotion && 'animate-marquee-slow',
            )}
          >

            {[0, 1].map((copy) => (

              <ul
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0"
              >

                {STACK.map((technology) => (

                  <li
                    key={technology}
                    className="flex items-center gap-6 pr-6 text-2xl font-medium tracking-tight text-paper/25 transition-colors duration-300 hover:text-signal md:gap-10 md:pr-10 md:text-4xl"
                  >

                    {technology}

                    <span className="size-1.5 rotate-45 border border-signal/50" />

                  </li>

                ))}

              </ul>

            ))}

          </div>

        </div>

        {/* Technology CTA */}

        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">

          <p className="text-center text-sm text-paper/60 md:text-left">
            The right technology for the right business challenge.
          </p>

          <Link
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-full border border-signal/30 px-6 py-3 text-sm font-medium text-signal transition-all hover:bg-signal hover:text-ink"
          >

            Discuss your requirements

            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />

          </Link>

        </div>

      </div>

    </section>
  )
}

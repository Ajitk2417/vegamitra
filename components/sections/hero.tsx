
'use client'

import { trackEvent } from '@/lib/analytics'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from 'motion/react'

import { useRef } from 'react'
import { InfrastructureField } from '@/components/infrastructure-field'
import { EASE } from '@/components/motion-primitives'
import { PillButton } from '@/components/site-ui'

const CAPABILITIES = [
  'IT Support',
  'Cybersecurity',
  'Cloud',
  'AI',
  'Automation',
  'Infrastructure',
]

const HEADLINE: {
  word: string
  style?: 'editorial' | 'accent'
}[][] = [
  [{ word: 'Technology' }],
  [
    { word: 'that' },
    { word: 'moves', style: 'editorial' },
  ],
  [
    { word: 'business' },
    { word: 'forward.', style: 'accent' },
  ],
]

function Separator() {
  return (
    <span
      aria-hidden="true"
      className="animate-sep inline-block size-[5px] border border-signal"
    />
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const smoothX = useSpring(mouseX, {
    stiffness: 60,
    damping: 25,
  })

  const smoothY = useSpring(mouseY, {
    stiffness: 60,
    damping: 25,
  })

  const spotlight = useMotionTemplate`
    radial-gradient(
      550px circle at ${smoothX}px ${smoothY}px,
      rgba(56,217,245,0.08),
      transparent 75%
    )
  `

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const visualY = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', '20%']
  )

  const visualOpacity = useTransform(
    scrollYProgress,
    [0, 0.85],
    [1, 0]
  )

  const textY = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', '8%']
  )

  const introDelay = reducedMotion ? 0 : 0.8

  return (
    <section
      ref={ref}
      id="home"
      onMouseMove={(event) => {
        if (reducedMotion) return

        const rect =
          event.currentTarget.getBoundingClientRect()

        mouseX.set(event.clientX - rect.left)
        mouseY.set(event.clientY - rect.top)
      }}
      className="relative isolate flex min-h-svh flex-col overflow-hidden"
    >
      {/* Background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div
  className="absolute inset-0"
  style={{
    background: 'linear-gradient(135deg, #253746 0%, #142331 45%, #146477 100%)',
  }}
/>

        <div className="grid-bg-fine absolute inset-0 opacity-90" />
  
        

        <div className="grid-bg animate-grid-drift absolute inset-0 [mask-image:radial-gradient(ellipse_at_75%_40%,black,transparent_75%)]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(56,217,245,0.18),transparent_65%)]" />

        <motion.div
          className="absolute inset-0 hidden md:block"
          style={{
            background: spotlight,
            opacity: reducedMotion ? 0 : 1,
          }}
        />

        <div className="absolute inset-y-0 left-5 w-px bg-line md:left-10" />

        <div className="absolute inset-y-0 right-5 w-px bg-line md:right-10" />
      </div>

      {/* Infrastructure Visual */}

      <motion.div
        aria-hidden="true"
        style={{
          y: reducedMotion ? 0 : visualY,
          opacity: reducedMotion ? 1 : visualOpacity,
        }}
        initial={
          reducedMotion
            ? false
            : { scale: 0.92 }
        }
        animate={{ scale: 1 }}
        transition={{
          duration: reducedMotion ? 0 : 1.8,
          ease: EASE,
        }}
        className="pointer-events-none absolute inset-x-0 top-[76px] h-[clamp(160px,29svh,280px)] md:top-0 md:h-full lg:-right-[3%] lg:left-[47%] lg:top-[8%] lg:h-[88%]"
      >
        <InfrastructureField className="hidden size-full md:block" />

        <InfrastructureField
          simplified
          className="size-full md:hidden"
        />
      </motion.div>

      {/* Main Content */}

      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-start md:justify-end px-5 pb-7 pt-[clamp(280px,39svh,380px)] md:px-10 md:pb-14 md:pt-36">

        <motion.div
          style={{ y: reducedMotion ? 0 : textY }}
          className="flex flex-col gap-5 md:gap-12"
        >

          {/* Brand Indicator */}

          <motion.div
            initial={
              reducedMotion ? false : { opacity: 0, y: 12 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              delay: introDelay,
            }}
            className="flex items-center justify-between gap-6"
          >
            <div className="flex items-center gap-3">

              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-50 motion-reduce:animate-none" />

                <span className="relative inline-flex size-2 rounded-full bg-signal" />
              </span>

              <p className="eyebrow text-paper/70">
                VEGAMITRA TECHNOLOGIES · INDIA
              </p>

            </div>

            <p className="eyebrow hidden text-paper/40 lg:block">
              [ BUILD / MANAGE / SECURE ]
            </p>

          </motion.div>

          {/* Animated Headline */}

          <h1
            aria-label="Technology that moves business forward."
            className="text-[clamp(1.75rem,10.5vw,3.5rem)] font-medium leading-[0.91] tracking-[-0.065em] md:text-[10vw] lg:text-[8.8vw] 2xl:text-[9rem]"
          >

            {HEADLINE.map((line, li) => (

              <span
                key={li}
                aria-hidden="true"
                className="block"
              >

                {line.map(({ word, style }, wi) => (

                  <span
                    key={wi}
                    className="inline-block overflow-hidden pb-[0.1em] align-top"
                  >

                    <motion.span
                      className={
                        style === 'accent'
                          ? 'inline-block text-signal'
                          : style === 'editorial'
                            ? 'font-editorial inline-block pr-[0.04em] text-paper/90'
                            : 'inline-block text-paper'
                      }

                      initial={
                        reducedMotion
                          ? false
                          : { y: '115%', rotate: 2 }
                      }

                      animate={{
                        y: 0,
                        rotate: 0,
                      }}

                      transition={{
                        duration: reducedMotion ? 0 : 1.1,
                        ease: EASE,
                        delay: introDelay + (li * 2 + wi) * 0.09,
                      }}
                    >
                      {word}

                      {wi < line.length - 1
                        ? '\u00a0'
                        : ''}

                    </motion.span>

                  </span>

                ))}

              </span>

            ))}

          </h1>

          {/* Description and Buttons */}

          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 24 }
            }

            animate={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: reducedMotion ? 0 : 1,
              ease: EASE,
              delay: introDelay + 0.5,
            }}

            className="flex flex-col gap-5 border-t border-line pt-5 md:gap-8 md:pt-8 md:flex-row md:items-end md:justify-between"
          >

            <div className="flex items-start gap-6">

              <span className="eyebrow hidden pt-1.5 text-signal md:block">
                (01)
              </span>

              <div>

                <p className="max-w-md text-pretty text-sm leading-relaxed text-paper/80 md:text-lg">
                  We build, manage and secure intelligent
                  technology solutions that keep modern
                  businesses moving forward.
                </p>

                <p className="eyebrow mt-3 text-paper/60 md:mt-5">
                  INFRASTRUCTURE TO INTELLIGENCE
                </p>

              </div>

            </div>

            <div
              className="flex flex-wrap items-center gap-2 md:gap-3"
              onClick={(event) => {
                if (!(event.target instanceof Element)) return

                const link = event.target.closest('a')
                const href = link?.getAttribute('href')

                if (href === '#contact') {
                  trackEvent('cta_click', {
                    button_name: 'Start a Project',
                    section: 'hero',
                  })
                }

                if (href === '#services') {
                  trackEvent('cta_click', {
                    button_name: 'Explore Services',
                    section: 'hero',
                  })
                }
              }}
            >

              <PillButton href="#contact" arrow="right">
                Start a Project
              </PillButton>

              <PillButton
                href="#services"
                variant="ghost"
                arrow="down"
              >
                Explore Services
              </PillButton>

            </div>

          </motion.div>

          {/* Scroll Indicator */}

          <motion.a
            href="#services"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: introDelay + 0.8,
            }}
            className="hidden w-fit items-center gap-3 text-paper/40 transition-colors hover:text-signal md:flex"
          >

            <span className="relative h-8 w-[1px] overflow-hidden bg-white/15">

              <motion.span
                className="absolute left-0 top-0 h-3 w-px bg-signal"

                animate={
                  reducedMotion
                    ? { y: 0 }
                    : { y: [0, 22, 0] }
                }

                transition={{
                  duration: 2,
                  repeat: reducedMotion ? 0 : Infinity,
                  ease: 'easeInOut',
                }}
              />

            </span>

            <span className="eyebrow">
              SCROLL TO EXPLORE
            </span>

          </motion.a>

        </motion.div>

      </div>

      {/* Technology Capability Strip */}

      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: introDelay + 0.7,
        }}
        className="relative z-10 border-t border-line bg-black/20"
      >

        <h2 className="sr-only">
          Core capabilities
        </h2>

        <div className="overflow-hidden py-4 md:hidden">

          <div className="animate-marquee flex w-max motion-reduce:animate-none">

            {[0, 1].map((copy) => (

              <ul
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center"
              >

                {CAPABILITIES.map((capability) => (

                  <li
                    key={capability}
                    className="eyebrow flex items-center gap-6 pr-6 text-paper/70"
                  >
                    {capability}
                    <Separator />
                  </li>

                ))}

              </ul>

            ))}

          </div>

        </div>

        <ul className="mx-auto hidden max-w-[1600px] items-center justify-between gap-3 px-10 py-5 md:flex">

          {CAPABILITIES.map((capability, i) => (

            <li
              key={capability}
              className="eyebrow flex items-center gap-3 text-paper/60 transition-colors hover:text-signal lg:gap-6"
            >

              <span className="text-paper/30">
                {String(i + 1).padStart(2, '0')}
              </span>

              {capability}

              {i < CAPABILITIES.length - 1 && (
                <span className="hidden lg:block">
                  <Separator />
                </span>
              )}

            </li>

          ))}

        </ul>

      </motion.div>

    </section>
  )
}

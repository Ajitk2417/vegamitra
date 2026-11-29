'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'

const LINES = [
  [{ w: 'From' }, { w: 'infrastructure' }],
  [{ w: 'to' }, { w: 'intelligence.', accent: true }],
]
const SUB = ["We don't just fix technology.", 'We build systems that help businesses move forward.']

function Word({
  word,
  progress,
  range,
  accent,
}: {
  word: string
  progress: MotionValue<number>
  range: [number, number]
  accent?: boolean
}) {
  const opacity = useTransform(progress, range, [0.1, 1])
  const y = useTransform(progress, range, ['0.35em', '0em'])
  const blur = useTransform(progress, range, ['blur(6px)', 'blur(0px)'])
  return (
    <motion.span
      style={{ opacity, y, filter: blur }}
      className={accent ? 'font-editorial inline-block text-signal' : 'inline-block'}
    >
      {word}
    </motion.span>
  )
}

export function Statement() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] })
  const lineScale = useTransform(scrollYProgress, [0, 0.6], [0, 1])
  const glowY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])
  const total = LINES.flat().length

  let k = 0
  const subWords = SUB.join(' ').split(' ')

  return (
    <section
      ref={ref}
      aria-label="Our approach"
      className="relative flex min-h-svh items-center overflow-hidden bg-[#050605] py-32"
    >
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <motion.div
        aria-hidden="true"
        style={{ y: glowY }}
        className="pointer-events-none absolute left-1/2 top-1/2 size-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(76,255,122,0.06),transparent_60%)]"
      />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <div className="mb-12 flex items-center gap-4 md:mb-16">
          <span className="eyebrow shrink-0 text-muted-foreground">Our approach</span>
          <div className="h-px flex-1 bg-line">
            <motion.div style={{ scaleX: lineScale }} aria-hidden="true" className="h-full origin-left bg-signal/70" />
          </div>
        </div>
        <h2
          aria-label="From infrastructure to intelligence."
          className="text-[14vw] font-medium leading-[0.9] tracking-[-0.06em] md:text-[9.5vw] 2xl:text-[9.5rem]"
        >
          {LINES.map((line, li) => (
            <span key={li} aria-hidden="true" className={li === 1 ? 'block md:pl-[12vw]' : 'block'}>
              {line.map(({ w, accent }, wi) => {
                const i = k++
                return (
                  <span key={wi}>
                    <Word
                      word={w}
                      progress={scrollYProgress}
                      range={[(i / (total + 1)) * 0.5, ((i + 1.4) / (total + 1)) * 0.5]}
                      accent={accent}
                    />
                    {wi < line.length - 1 ? ' ' : ''}
                  </span>
                )
              })}
            </span>
          ))}
        </h2>
        <p
          aria-label={SUB.join(' ')}
          className="mt-14 max-w-2xl text-pretty text-xl leading-snug tracking-[-0.02em] md:ml-auto md:mt-24 md:text-3xl"
        >
          {subWords.map((w, i) => (
            <span key={i} aria-hidden="true">
              <Word
                word={w}
                progress={scrollYProgress}
                range={[0.5 + (i / subWords.length) * 0.4, 0.55 + ((i + 1) / subWords.length) * 0.4]}
              />{' '}
              {i === 4 && <br className="hidden md:block" />}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}

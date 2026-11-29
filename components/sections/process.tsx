'use client'

import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { EASE } from '@/components/motion-primitives'
import { SectionHeader } from '@/components/site-ui'

const STEPS = [
  { title: 'Discover', desc: 'Understand the business, infrastructure and requirements.' },
  { title: 'Design', desc: 'Create the right technology strategy and solution.' },
  { title: 'Deploy', desc: 'Implement, integrate and test.' },
  { title: 'Support', desc: 'Monitor, maintain and continuously improve.' },
]

export function Process() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="process" className="relative border-t border-line py-24 md:py-40">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHeader index="04" label="How we work" title="Simple process. Serious execution." />

        <div className="relative mt-16 md:mt-24">
          <div aria-hidden="true" className="absolute bottom-0 left-[7px] top-0 w-px bg-line lg:hidden">
            <motion.div style={{ scaleY: progress }} className="size-full origin-top bg-signal" />
          </div>
          <div aria-hidden="true" className="absolute inset-x-0 top-[7px] hidden h-px bg-line lg:block">
            <motion.div style={{ scaleX: progress }} className="size-full origin-left bg-signal" />
          </div>
        <ol ref={ref} className="relative grid grid-cols-1 gap-0 lg:grid-cols-4">

          {STEPS.map((step, i) => (
            <motion.li
              key={step.title}
              className="relative pb-14 pl-12 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-10 lg:pt-16"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 }}
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 flex size-[15px] items-center justify-center rounded-full border border-signal bg-ink lg:top-0"
              >
                <span className="size-[5px] rounded-full bg-signal" />
              </span>
              <p className="eyebrow text-muted-foreground">
                <span className="text-signal">{String(i + 1).padStart(2, '0')}</span> — Step
              </p>
              <h3 className="mt-4 text-4xl font-semibold uppercase tracking-[-0.04em] md:text-5xl">{step.title}</h3>
              <p className="mt-4 max-w-xs text-pretty leading-relaxed text-paper/60">{step.desc}</p>
            </motion.li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  )
}

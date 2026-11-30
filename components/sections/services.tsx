
'use client'

import {
  Bot,
  Cloud,
  Code2,
  LifeBuoy,
  MonitorCog,
  Network,
  Printer,
  ShieldCheck,
  ArrowUpRight,
  Plus,
  type LucideIcon,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { trackEvent } from '@/lib/analytics'
import { EASE } from '@/components/motion-primitives'
import { SectionHeader } from '@/components/site-ui'

const SERVICES: {
  name: string
  desc: string
  tags: string[]
  Icon: LucideIcon
}[] = [
  {
    name: 'Managed IT Services',
    desc: 'Proactive technical support, monitoring and maintenance for your business.',
    tags: ['Helpdesk', 'Monitoring', 'Maintenance'],
    Icon: MonitorCog,
  },
  {
    name: 'IT Infrastructure',
    desc: 'Networks, systems, hardware and on-site technical support designed for reliability.',
    tags: ['Networks', 'Hardware', 'On-site'],
    Icon: Network,
  },
  {
    name: 'Cybersecurity',
    desc: 'Security assessment, vulnerability management, hardening and protection.',
    tags: ['Assessment', 'Hardening', 'Protection'],
    Icon: ShieldCheck,
  },
  {
    name: 'Printer & Document Solutions',
    desc: 'Enterprise printer deployment, service, AMC and document workflow support.',
    tags: ['Deployment', 'Service', 'Workflows'],
    Icon: Printer,
  },
  {
    name: 'Web & Software Development',
    desc: 'Modern websites, business applications and digital platforms built around your requirements.',
    tags: ['Websites', 'Applications', 'Platforms'],
    Icon: Code2,
  },
  {
    name: 'Cloud & DevOps',
    desc: 'Cloud infrastructure, deployment automation and scalable technology environments.',
    tags: ['Cloud', 'CI/CD', 'Scaling'],
    Icon: Cloud,
  },
  {
    name: 'AI & Automation',
    desc: 'AI-powered workflows and automation that reduce repetitive work and improve productivity.',
    tags: ['Workflows', 'AI agents', 'Integrations'],
    Icon: Bot,
  },
  {
    name: 'AMC & Technical Support',
    desc: 'Reliable long-term technical support with preventive maintenance and rapid issue resolution.',
    tags: ['Preventive', 'Coverage', 'Response'],
    Icon: LifeBuoy,
  },
]

function ServiceVisual({ Icon }: { Icon: LucideIcon }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-36 items-center justify-center overflow-hidden"
    >
      <div className="grid-bg-fine absolute inset-0 opacity-50" />

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(54,211,235,0.14), transparent 70%)',
        }}
      />

      <div className="absolute size-32 rounded-full border border-dashed border-signal/20 transition-transform duration-1000 group-hover:rotate-90" />

      <div className="absolute size-24 rounded-full border border-signal/30 transition-all duration-700 group-hover:scale-110 group-hover:border-signal/70" />

      <div className="absolute size-20 rounded-2xl border border-signal/10 bg-signal/5 transition-all duration-500 group-hover:rotate-12 group-hover:bg-signal/10" />

      <motion.div
        whileHover={{ scale: 1.12 }}
        className="relative flex size-16 items-center justify-center rounded-2xl border border-signal/30 bg-[#183b4c] shadow-[0_0_35px_rgba(54,211,235,0.15)]"
      >
        <Icon
          strokeWidth={1.4}
          className="size-8 text-signal"
        />
      </motion.div>

      <span className="absolute left-3 top-3 size-1.5 rounded-full bg-signal/70" />
      <span className="absolute bottom-3 right-3 size-1.5 rounded-full bg-signal/40" />

      <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/40 to-transparent" />
    </div>
  )
}

export function Services() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section
      id="services"
      className="relative isolate overflow-hidden py-24 md:py-32"
      style={{
        background:
          'linear-gradient(145deg, #142331 0%, #101e2a 45%, #142f3d 100%)',
      }}
    >
      {/* Background effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="grid-bg absolute inset-0 opacity-30" />

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 85% 15%, rgba(54,211,235,0.09), transparent 50%)',
          }}
        />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/40 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">

        {/* Section heading */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            index="02"
            label="Our expertise"
            title="Technology built around the way you work."
          />

          <div className="flex shrink-0 items-center gap-3 pb-3">
            <span className="relative flex size-2">
              <span className="absolute size-full animate-ping rounded-full bg-signal opacity-40" />
              <span className="relative size-2 rounded-full bg-signal" />
            </span>

            <p className="eyebrow text-muted-foreground">
              <span className="text-signal">08</span> Core capabilities
            </p>
          </div>
        </div>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/60 md:text-lg">
          Intelligent solutions. Reliable infrastructure.
          Connected businesses.
        </p>

        {/* Service cards */}
        <div className="mt-12 grid grid-cols-1 items-start gap-5 sm:grid-cols-2 xl:grid-cols-4 md:mt-16">

          {SERVICES.map((s, i) => {
            const num = String(i + 1).padStart(2, '0')
            const isActive = active === i
            const detailsId = `service-details-${i}`

            return (
              <motion.article
                key={s.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  ease: EASE,
                  delay: (i % 4) * 0.08,
                }}
                className={cn(
                  'group relative overflow-hidden rounded-2xl border transition-all duration-500',
                  isActive
                    ? 'border-signal/70 shadow-[0_0_35px_rgba(54,211,235,0.12)]'
                    : 'border-white/10 hover:-translate-y-1 hover:border-signal/50 hover:shadow-[0_10px_40px_rgba(54,211,235,0.08)]',
                )}
                style={{
                  background:
                    'linear-gradient(145deg, #203746 0%, #172936 100%)',
                }}
              >

                {/* Card top */}
                <div className="flex items-center justify-between px-5 pt-5">
                  <span className="eyebrow text-signal">
                    {num} / SERVICE
                  </span>

                  <ArrowUpRight className="size-4 text-paper/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-signal" />
                </div>

                {/* Animated visual */}
                <div className="px-4 pt-3">
                  <ServiceVisual Icon={s.Icon} />
                </div>

                {/* Card content */}
                <div className="p-5">
                  <h3 className="min-h-[3.5rem] text-xl font-medium leading-tight tracking-tight text-paper transition-colors duration-300 group-hover:text-signal">
                    {s.name}
                  </h3>

                  <p className="mt-3 min-h-[5rem] text-sm leading-relaxed text-paper/60">
                    {s.desc}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {s.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.025] px-2.5 py-1 text-[10px] text-paper/65"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Expand button */}
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={detailsId}
                    onClick={() => {
                      if (!isActive) {
                        trackEvent('service_select', {
                          service_name: s.name,
                          section: 'services',
                        })
                      }

                      setActive(isActive ? null : i)
                    }}
                    className="mt-6 flex w-full items-center justify-between border-t border-white/10 pt-4 text-left text-xs font-medium text-signal"
                  >
                    {isActive
                      ? 'Close details'
                      : 'Explore capability'}

                    <span
                      className={cn(
                        'flex size-8 items-center justify-center rounded-full border border-signal/25 transition-all duration-300',
                        isActive
                          ? 'rotate-45 bg-signal text-ink'
                          : 'group-hover:bg-signal group-hover:text-ink',
                      )}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>

                  {/* Expanded details */}
                  <div id={detailsId}>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.4,
                            ease: EASE,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 border-t border-white/10 pt-5">

                            <p className="eyebrow mb-4 text-signal">
                              Key capabilities
                            </p>

                            <ul className="space-y-3">
                              {s.tags.map((tag) => (
                                <li
                                  key={tag}
                                  className="flex items-center gap-3 text-sm text-paper/75"
                                >
                                  <span className="size-1.5 rounded-full bg-signal" />
                                  {tag}
                                </li>
                              ))}
                            </ul>

                            <Link
                              href="#contact"
                              className="mt-6 flex items-center justify-between rounded-full bg-signal px-4 py-3 text-xs font-semibold text-ink transition-opacity hover:opacity-80"
                            >
                              Discuss your requirements
                              <ArrowUpRight className="size-4" />
                            </Link>

                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col gap-6 rounded-2xl border border-signal/20 bg-signal/[0.035] p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <p className="eyebrow mb-3 text-signal">
              Your technology partner
            </p>

            <h3 className="text-2xl font-medium tracking-tight text-paper md:text-3xl">
              Need a solution built for your business?
            </h3>

            <p className="mt-2 text-sm text-paper/60">
              Let&apos;s discuss your technology requirements.
            </p>
          </div>

          <Link
            href="#contact"
            className="inline-flex shrink-0 items-center justify-center gap-4 rounded-full bg-signal px-6 py-4 text-sm font-semibold text-ink transition-opacity hover:opacity-80"
          >
            Talk to Vegamitra
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

      </div>
    </section>
  )
}

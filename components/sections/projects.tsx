
'use client'

import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  ArrowRight,
  Layers3,
  Plus,
  CheckCircle2,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { EASE } from '@/components/motion-primitives'
import { SectionHeader } from '@/components/site-ui'
import { cn } from '@/lib/utils'
import { trackEvent } from '@/lib/analytics'

const FILTERS = [
  'All projects',
  'Infrastructure',
  'Security',
  'Print',
  'Automation',
]

const PROJECTS = [
  {
    id: '01',
    title: 'Enterprise IT Support',
    category: 'IT Infrastructure',
    filter: 'Infrastructure',
    description:
      'Connected IT environments designed to improve operational reliability and simplify everyday technology management.',
    scope: [
      'Helpdesk',
      'Device management',
      'On-site support',
    ],
    image: '/images/project-enterprise-it.webp',
    alt: 'Abstract rows of server rack lights glowing in a dark room',
  },
  {
    id: '02',
    title: 'Secure Infrastructure',
    category: 'Cybersecurity',
    filter: 'Security',
    description:
      'A layered approach to infrastructure security, focused on reducing vulnerabilities and protecting critical business systems.',
    scope: [
      'Assessment',
      'System hardening',
      'Access control',
    ],
    image: '/images/project-secure-infra.webp',
    alt: 'Layered dark glass planes forming an abstract shield',
  },
  {
    id: '03',
    title: 'Printer Fleet Management',
    category: 'Managed Print Solutions',
    filter: 'Print',
    description:
      'Structured printer deployment and preventive maintenance designed to support reliable enterprise document operations.',
    scope: [
      'Deployment',
      'Preventive AMC',
      'Document workflows',
    ],
    image: '/images/project-print-fleet.webp',
    alt: 'Floating paper sheets connected by thin data lines',
  },
  {
    id: '04',
    title: 'Business Automation',
    category: 'AI & Automation',
    filter: 'Automation',
    description:
      'Intelligent workflows designed to simplify repetitive processes and connect business applications.',
    scope: [
      'Process mapping',
      'Workflow automation',
      'Integrations',
    ],
    image: '/images/project-automation.webp',
    alt: 'Streams of particles flowing through connected nodes',
  },
]

type Project = (typeof PROJECTS)[number]

function ProjectCard({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  const [expanded, setExpanded] = useState(false)

  const detailsId = `project-details-${project.id}`

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.5,
        ease: EASE,
        delay: index * 0.05,
      }}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-500',
        expanded
          ? 'border-signal/60'
          : 'border-white/10 hover:border-signal/50',
      )}
      style={{
        background:
          'linear-gradient(145deg, #203746, #152633)',
      }}
    >

      {/* Project image */}

      <div className="relative aspect-[16/10] overflow-hidden bg-[#10232f]">

        <Image
          src={project.image}
          alt={project.alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
        />

        {/* Metallic blue image overlay */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,25,40,0.15), rgba(12,29,42,0.05) 45%, rgba(12,29,42,0.85) 100%)',
          }}
        />

        <div className="pointer-events-none absolute inset-0 bg-cyan-900/10 mix-blend-color" />

        {/* Project number */}

        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-[#10232f]/70 px-4 py-2 backdrop-blur-md">

          <span className="size-1.5 rounded-full bg-signal" />

          <span className="font-mono text-[10px] tracking-widest text-paper">
            PROJECT / {project.id}
          </span>

        </div>

        {/* Top right enquiry button */}

        <Link
          href="#contact"
          aria-label={`Discuss ${project.title}`}
          className="absolute right-5 top-5 flex size-12 items-center justify-center rounded-full border border-white/20 bg-[#10232f]/60 text-paper backdrop-blur-md transition-all duration-300 hover:bg-signal hover:text-ink"
        >
          <ArrowUpRight className="size-5" />
        </Link>

        {/* Image bottom category */}

        <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3">

          <span className="eyebrow text-signal">
            {project.category}
          </span>

          <span className="rounded-full border border-white/15 bg-black/20 px-3 py-1.5 text-[10px] text-paper/80 backdrop-blur-md">
            Project concept
          </span>

        </div>

        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-signal/60 to-transparent" />

      </div>

      {/* Project information */}

      <div className="relative flex flex-1 flex-col p-6 md:p-8">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(ellipse at top right, rgba(56,217,245,0.08), transparent 65%)',
          }}
        />

        <div className="relative">

          <h3 className="text-2xl font-semibold tracking-[-0.035em] text-paper transition-colors duration-300 group-hover:text-signal md:text-3xl">
            {project.title}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-paper/60 md:text-base">
            {project.description}
          </p>

          {/* Technology tags */}

          <div className="mt-6 flex flex-wrap gap-2">

            {project.scope.map((item) => (

              <span
                key={item}
                className="rounded-full border border-signal/15 bg-signal/[0.035] px-3 py-1.5 text-[11px] text-paper/70"
              >
                {item}
              </span>

            ))}

          </div>

        </div>

        {/* Interactive details button */}

        <div className="relative mt-auto pt-7">

          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() => {
              if (!expanded) {
                trackEvent('project_view', {
                  project_name: project.title,
                  project_category: project.category,
                  section: 'projects',
                })
              }

              setExpanded(!expanded)
            }}
            className="flex w-full items-center justify-between border-t border-white/10 pt-5 text-left text-sm font-medium text-signal"
          >

            {expanded
              ? 'Close project scope'
              : 'Explore project scope'}

            <span
              className={cn(
                'flex size-9 items-center justify-center rounded-full border border-signal/25 transition-all duration-300',
                expanded
                  ? 'rotate-45 bg-signal text-ink'
                  : 'hover:bg-signal hover:text-ink',
              )}
            >

              <Plus className="size-4" />

            </span>

          </button>

          <div id={detailsId}>

            <AnimatePresence initial={false}>

              {expanded && (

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

                  <div className="mt-5 rounded-xl border border-signal/15 bg-[#10232f]/60 p-5">

                    <p className="eyebrow mb-5 text-signal">
                      Proposed project scope
                    </p>

                    <ul className="space-y-4">

                      {project.scope.map((item) => (

                        <li
                          key={item}
                          className="flex items-center gap-3 text-sm text-paper/75"
                        >

                          <CheckCircle2 className="size-4 shrink-0 text-signal" />

                          {item}

                        </li>

                      ))}

                    </ul>

                    <Link
                      href="#contact"
                      className="mt-6 flex items-center justify-between rounded-full bg-signal px-5 py-3 text-xs font-semibold text-ink transition-opacity hover:opacity-80"
                    >

                      Discuss a similar project

                      <ArrowUpRight className="size-4" />

                    </Link>

                  </div>

                </motion.div>

              )}

            </AnimatePresence>

          </div>

        </div>

      </div>

    </motion.article>
  )
}

export function Projects() {
  const [activeFilter, setActiveFilter] =
    useState('All projects')

  const filteredProjects =
    activeFilter === 'All projects'
      ? PROJECTS
      : PROJECTS.filter(
          (project) => project.filter === activeFilter,
        )

  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden py-24 md:py-32"
      style={{
        background:
          'linear-gradient(145deg, #101e2b 0%, #142b38 50%, #142331 100%)',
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
              'radial-gradient(ellipse at 80% 10%, rgba(56,217,245,0.10), transparent 50%)',
          }}
        />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/50 to-transparent" />

      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">

        {/* Section heading */}

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">

          <SectionHeader
            index="05"
            label="Technology portfolio"
            title="Technology in action."
          />

          <div className="flex items-center gap-3 pb-3">

            <Layers3 className="size-5 text-signal" />

            <span className="eyebrow text-paper/60">
              04 / Project concepts
            </span>

          </div>

        </div>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/60 md:text-lg">
          Real-world challenges. Practical technology
          solutions. Explore representative project concepts
          across our core technology capabilities.
        </p>

        {/* Project category filters */}

        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-white/10 pb-7 md:gap-3">

          {FILTERS.map((filter) => (

            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                'relative rounded-full border px-4 py-2.5 text-xs font-medium transition-all duration-300 md:px-5 md:py-3 md:text-sm',
                activeFilter === filter
                  ? 'border-signal bg-signal text-ink shadow-[0_0_20px_rgba(56,217,245,0.15)]'
                  : 'border-white/10 bg-white/[0.025] text-paper/60 hover:border-signal/40 hover:text-signal',
              )}
            >

              {filter}

            </button>

          ))}

        </div>

        {/* Results counter */}

        <div className="mt-6 flex items-center justify-between">

          <p className="eyebrow text-paper/40">
            Showing{' '}
            <span className="text-signal">
              {String(filteredProjects.length).padStart(2, '0')}
            </span>{' '}
            project concepts
          </p>

          <span className="hidden font-mono text-[10px] tracking-widest text-paper/30 sm:block">
            VM / PORTFOLIO
          </span>

        </div>

        {/* Project grid */}

        <motion.div
          layout
          className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8"
        >

          <AnimatePresence mode="popLayout">

            {filteredProjects.map((project, index) => (

              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />

            ))}

          </AnimatePresence>

        </motion.div>

        {/* Project enquiry banner */}

        <div
          className="relative mt-16 overflow-hidden rounded-3xl border border-signal/20 p-7 md:p-12"
          style={{
            background:
              'linear-gradient(110deg, #203b4a, #16303e, #142633)',
          }}
        >

          <div
            aria-hidden="true"
            className="grid-bg-fine pointer-events-none absolute inset-0 opacity-30"
          />

          <div className="pointer-events-none absolute -right-20 -top-32 size-96 rounded-full border border-signal/10" />

          <div className="pointer-events-none absolute -right-10 -top-20 size-72 rounded-full border border-signal/10" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

            <div>

              <p className="eyebrow mb-4 text-signal">
                Build something meaningful
              </p>

              <h3 className="text-3xl font-medium tracking-[-0.035em] text-paper md:text-4xl">
                Have a project in mind?
              </h3>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-paper/60 md:text-base">
                Let&apos;s turn your technology requirements
                into practical, reliable and scalable solutions.
              </p>

            </div>

            <Link
              href="#contact"
              className="group inline-flex shrink-0 items-center justify-center gap-5 rounded-full bg-signal px-7 py-4 text-sm font-semibold text-ink transition-all duration-300 hover:shadow-[0_0_30px_rgba(56,217,245,0.30)]"
            >

              Start your project

              <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" />

            </Link>

          </div>

        </div>

      </div>

    </section>
  )
}

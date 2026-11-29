import { Reveal, SplitHeading } from '@/components/motion-primitives'
import { Eyebrow } from '@/components/site-ui'

const PILLARS = ['Operations', 'Infrastructure', 'Security', 'Cloud', 'Automation']

function GridAccent() {
  return (
    <svg viewBox="0 0 400 240" className="h-auto w-full" aria-hidden="true" fill="none">
      {Array.from({ length: 11 }, (_, i) => (
        <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="240" stroke="var(--paper)" strokeOpacity="0.06" />
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 40} x2="400" y2={i * 40} stroke="var(--paper)" strokeOpacity="0.06" />
      ))}
      <path
        d="M0 200 L80 200 L80 120 L200 120 L200 80 L320 80 L320 40 L400 40"
        stroke="var(--signal)"
        strokeWidth="1.5"
        pathLength={1}
        strokeDasharray="1"
        className="animate-draw"
      />
      {[
        [80, 200],
        [200, 120],
        [320, 80],
      ].map(([x, y]) => (
        <rect key={`${x}`} x={x - 3} y={y - 3} width="6" height="6" fill="var(--ink)" stroke="var(--signal)" />
      ))}
    </svg>
  )
}

export function Intro() {
  return (
    <section id="who-we-are" className="relative overflow-hidden border-t border-line py-24 md:py-40">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-8">
        <div className="relative flex flex-col justify-between gap-10 lg:col-span-5">
          <Reveal>
            <Eyebrow index="01" label="Who we are" />
          </Reveal>
          <Reveal delay={0.1} y={80}>
            <p
              aria-hidden="true"
              className="text-outline select-none text-[46vw] font-medium leading-[0.78] tracking-[-0.07em] lg:text-[22rem]"
            >
              01
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col justify-end gap-12 lg:col-span-7 lg:pb-6">
          <SplitHeading
            text="Technology shouldn't become another problem to manage."
            className="text-balance text-[2.6rem] font-medium leading-[0.96] tracking-[-0.045em] md:text-6xl lg:text-[5.25rem]"
          />
          <div className="grid gap-10 md:grid-cols-2 md:gap-8">
            <Reveal delay={0.1} className="order-2 md:order-1">
              <GridAccent />
            </Reveal>
            <Reveal delay={0.15} className="order-1 flex flex-col gap-8 md:order-2">
              <p className="text-pretty text-lg leading-relaxed text-paper/70">
                Vegamitra Technologies helps businesses build, manage and secure dependable technology
                environments—from everyday IT operations to cybersecurity, cloud, automation and digital
                transformation.
              </p>
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {PILLARS.map((p) => (
                  <li key={p} className="eyebrow flex items-center gap-2 text-paper/45">
                    <span aria-hidden="true" className="size-1 bg-signal" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

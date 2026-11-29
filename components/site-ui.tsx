import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Magnetic, Reveal, SplitHeading } from '@/components/motion-primitives'

export function Eyebrow({ index, label, className }: { index: string; label: string; className?: string }) {
  return (
    <p className={cn('eyebrow flex items-center gap-3 text-muted-foreground', className)}>
      <span className="text-signal">{index}</span>
      <span aria-hidden="true" className="text-paper/25">
        /
      </span>
      <span>{label}</span>
    </p>
  )
}

export function SectionHeader({
  index,
  label,
  title,
  className,
  titleClassName,
}: {
  index: string
  label: string
  title: string
  className?: string
  titleClassName?: string
}) {
  return (
    <div className={cn('flex flex-col gap-6 md:gap-8', className)}>
      <Reveal>
        <Eyebrow index={index} label={label} />
      </Reveal>
      <SplitHeading
        text={title}
        className={cn(
          'max-w-4xl text-balance text-[2.6rem] font-medium leading-[0.96] tracking-[-0.045em] md:text-6xl lg:text-7xl',
          titleClassName,
        )}
      />
    </div>
  )
}

const ARROWS = { right: '→', down: '↓', 'up-right': '↗' } as const

export function PillButton({
  href,
  children,
  variant = 'primary',
  arrow,
  className,
}: {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'ghost' | 'dark' | 'light'
  arrow?: keyof typeof ARROWS
  className?: string
}) {
  const glyph = arrow ? ARROWS[arrow] : null
  const axis = arrow === 'down' ? 'y' : 'x'
  return (
    <Magnetic strength={0.25}>
      <Link
        href={href}
        className={cn(
          'group relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-full pl-6 text-sm font-medium transition-colors duration-500 md:h-14 md:pl-7 md:text-[15px]',
          glyph ? 'pr-2 md:pr-2' : 'pr-6 md:pr-7',
          variant === 'primary' && 'bg-signal text-ink',
          variant === 'ghost' && 'border border-paper/20 text-paper hover:border-paper/60',
          variant === 'dark' && 'bg-ink text-paper',
          variant === 'light' && 'bg-paper text-ink',
          className,
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'absolute inset-0 origin-bottom scale-y-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100',
            variant === 'primary' && 'bg-paper',
            variant === 'ghost' && 'bg-paper/[0.06]',
            variant === 'dark' && 'bg-paper/15',
            variant === 'light' && 'bg-signal',
          )}
        />
        <span className="relative">{children}</span>
        {glyph && (
          <span
            aria-hidden="true"
            className={cn(
              'relative flex size-8 items-center justify-center overflow-hidden rounded-full md:size-10',
              variant === 'primary' || variant === 'light' ? 'bg-ink text-paper' : 'bg-paper text-ink',
            )}
          >
            <span
              className={cn(
                'block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                axis === 'y' ? 'group-hover:translate-y-[160%]' : 'group-hover:translate-x-[160%]',
              )}
            >
              {glyph}
            </span>
            <span
              className={cn(
                'absolute transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0',
                axis === 'y' ? '-translate-y-[160%]' : '-translate-x-[160%]',
              )}
            >
              {glyph}
            </span>
          </span>
        )}
      </Link>
    </Magnetic>
  )
}

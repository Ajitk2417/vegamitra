
import Image from 'next/image'
import { cn } from '@/lib/utils'

export function LogoMark({
  className,
}: {
  className?: string
}) {
  return (
    <span
      className={cn(
        'relative block h-[52px] w-[76px] shrink-0 overflow-hidden',
        className
      )}
    >
      <Image
        src="/images/vegamitra-logo.webp"
        alt=""
        fill
        priority
        sizes="120px"
        className="object-contain scale-[1.55] transition-transform duration-500 group-hover:scale-[1.65]"
        style={{
          filter: 'drop-shadow(0 0 8px rgba(56,217,245,0.35))',
        }}
      />
    </span>
  )
}

export function Logo({
  className,
}: {
  className?: string
}) {
  return (
    <span
      className={cn(
        'group flex items-center gap-1 text-paper',
        className
      )}
    >
      <LogoMark />

      <span className="flex flex-col leading-none">
        <span
          className="bg-clip-text text-[16px] font-bold tracking-[0.10em] text-transparent sm:text-[19px]"
          style={{
            backgroundImage:
              'linear-gradient(110deg, #ffffff 0%, #a9bbc9 45%, #38d9f5 100%)',
          }}
        >
          VEGAMITRA
        </span>

        <span className="mt-[6px] text-[8px] font-medium tracking-[0.32em] text-[#a9bbc9] sm:text-[9px]">
          TECHNOLOGIES
        </span>
      </span>
    </span>
  )
}

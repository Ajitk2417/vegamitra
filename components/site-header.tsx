
'use client'

import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { useLenis } from '@/components/smooth-scroll'
import { Magnetic, EASE } from '@/components/motion-primitives'
import { Logo } from '@/components/logo'

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const lenis = useLenis()

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const elements = NAV.map((item) =>
      document.getElementById(item.href.slice(1))
    ).filter((el): el is HTMLElement => !!el)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`)
          }
        })
      },
      {
        rootMargin: '-40% 0px -50% 0px',
      }
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }

    onScroll()

    window.addEventListener('scroll', onScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (open) {
      lenis?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      lenis?.start()
      document.body.style.overflow = ''
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      lenis?.start()
    }
  }, [open, lenis])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1280) {
        setOpen(false)
      }
    }

    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled ? 'pt-2' : 'pt-4 md:pt-5'
        )}
      >
        <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-3 px-3 md:px-8 xl:px-10">

          {/* BRAND PANEL */}

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className={cn(
              'relative shrink-0 overflow-hidden rounded-[18px] border px-2 pr-4 backdrop-blur-2xl transition-all duration-500 sm:px-3 sm:pr-5',
              scrolled
                ? 'border-[#38d9f5]/20 bg-[#10212e]/95'
                : 'border-[#38d9f5]/30 bg-[#142735]/80'
            )}
            style={{
              boxShadow:
                '0 8px 30px rgba(0,0,0,0.20), inset 0 1px 0 rgba(255,255,255,0.07)',
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#38d9f5]/80 to-transparent"
            />

            <Link
              href="#home"
              aria-label="Vegamitra Technologies home"
              onClick={() => {
                setOpen(false)
                setActive('#home')
              }}
              className="flex items-center"
            >
              <Logo />
            </Link>
          </motion.div>

          {/* FLOATING DESKTOP MENU */}

          <motion.nav
            aria-label="Primary navigation"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: EASE,
              delay: 0.1,
            }}
            className="hidden xl:block"
          >
            <ul
              className={cn(
                'flex items-center gap-1 rounded-full border p-[5px] backdrop-blur-2xl transition-all duration-500',
                scrolled
                  ? 'border-white/10 bg-[#10212e]/95'
                  : 'border-white/15 bg-[#10212e]/75'
              )}
              style={{
                boxShadow:
                  '0 8px 30px rgba(0,0,0,0.20)',
              }}
            >
              {NAV.map((item) => {
                const isActive = active === item.href

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setActive(item.href)}
                      aria-current={
                        isActive ? 'location' : undefined
                      }
                      className={cn(
                        'group relative block whitespace-nowrap rounded-full px-3 py-3 text-[13px] font-medium transition-colors duration-300 2xl:px-5',
                        isActive
                          ? 'text-[#38d9f5]'
                          : 'text-[#c3d0dc] hover:text-white'
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="split-nav-active"
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full border border-[#38d9f5]/20 bg-[#38d9f5]/10"
                          transition={{
                            duration: 0.5,
                            ease: EASE,
                          }}
                        />
                      )}

                      <span className="relative">
                        {item.label}
                      </span>

                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute bottom-[5px] left-1/2 h-px w-4 -translate-x-1/2 bg-[#38d9f5] transition-transform duration-300',
                          isActive
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100'
                        )}
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </motion.nav>

          {/* CONTACT AND MOBILE MENU */}

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.7,
              ease: EASE,
              delay: 0.2,
            }}
            className="flex shrink-0 items-center gap-2"
          >
            <Magnetic className="hidden sm:inline-block">
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="group flex h-[46px] items-center gap-3 rounded-full px-5 text-[13px] font-semibold text-[#10212e] transition-all duration-300 hover:brightness-110"
                style={{
                  background:
                    'linear-gradient(110deg, #72bfff, #38d9f5)',
                  boxShadow:
                    '0 0 24px rgba(56,217,245,0.20)',
                }}
              >
                Let's Talk

                <span className="flex size-6 items-center justify-center rounded-full bg-[#10212e] text-[#38d9f5] transition-transform duration-300 group-hover:rotate-12">
                  ↗
                </span>
              </Link>
            </Magnetic>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="relative flex size-[46px] items-center justify-center rounded-full border border-[#38d9f5]/30 bg-[#10212e]/90 backdrop-blur-xl xl:hidden"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'absolute h-px w-5 bg-[#38d9f5] transition-transform duration-300',
                  open
                    ? 'rotate-45'
                    : '-translate-y-[4px]'
                )}
              />

              <span
                aria-hidden="true"
                className={cn(
                  'absolute h-px w-5 bg-[#38d9f5] transition-transform duration-300',
                  open
                    ? '-rotate-45'
                    : 'translate-y-[4px]'
                )}
              />
            </button>
          </motion.div>
        </div>
      </header>

      {/* MOBILE NAVIGATION */}

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto px-6 pb-8 pt-28 xl:hidden"
            style={{
              background:
                'linear-gradient(145deg, #10212e, #142331, #146477)',
            }}
          >
            <div
              aria-hidden="true"
              className="grid-bg pointer-events-none absolute inset-0 opacity-40"
            />

            <nav
              aria-label="Mobile"
              className="relative flex-1"
            >
              <ul className="flex flex-col">
                {NAV.map((item, index) => (
                  <li
                    key={item.href}
                    className="overflow-hidden border-b border-white/10"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        ease: EASE,
                        delay: index * 0.06,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => {
                          setActive(item.href)
                          setOpen(false)
                        }}
                        className={cn(
                          'flex items-center justify-between py-5 text-3xl font-semibold tracking-tight sm:text-5xl',
                          active === item.href
                            ? 'text-[#38d9f5]'
                            : 'text-white'
                        )}
                      >
                        {item.label}

                        <span className="font-mono text-xs tracking-widest text-[#a9bbc9]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="relative mt-8 flex flex-col gap-6">
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex h-14 items-center justify-between rounded-full bg-[#38d9f5] px-6 font-semibold text-[#10212e]"
              >
                Let's Talk
                <span>↗</span>
              </Link>

              <a
                href="mailto:hello@vegamitra.com"
                className="text-sm text-[#a9bbc9]"
              >
                hello@vegamitra.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

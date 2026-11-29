
'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'

const EASE = [0.76, 0, 0.24, 1] as const

export function Preloader() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const mobile = window.matchMedia(
      '(max-width: 767px)'
    ).matches

    if (reduced || mobile) return

    try {
      if (
        sessionStorage.getItem('vegamitra-loaded')
      ) {
        return
      }

      sessionStorage.setItem(
        'vegamitra-loaded',
        'true'
      )
    } catch {
      return
    }

    setShow(true)

    const timer = window.setTimeout(() => {
      setShow(false)
    }, 350)

    return () => window.clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[95] flex flex-col items-start justify-end bg-ink p-6 md:p-10"
          initial={{
            clipPath: 'inset(0 0 0% 0)',
          }}
          exit={{
            clipPath: 'inset(0 0 100% 0)',
          }}
          transition={{
            duration: 0.25,
            ease: EASE,
          }}
        >
          <div className="overflow-hidden">
            <motion.p
              className="text-4xl font-semibold tracking-tight text-paper md:text-7xl"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{
                duration: 0.25,
                ease: EASE,
              }}
            >
              Vegamitra
              <span className="text-signal">.</span>
            </motion.p>
          </div>

          <div className="mt-6 h-px w-full bg-line">
            <motion.div
              className="h-px origin-left bg-signal"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 0.3,
                ease: EASE,
              }}
            />
          </div>

          <p className="eyebrow mt-4 text-muted-foreground">
            Technology that moves your business forward
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

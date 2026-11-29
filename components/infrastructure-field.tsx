
'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

type Vec = {
  x: number
  y: number
  z: number
}

const ELECTRIC_CYAN = '56,217,245'
const CYAN = '64,152,207'
const TAU = Math.PI * 2

const SYSTEMS = [
  'CLOUD',
  'SECURITY',
  'DATA',
  'AI',
  'INFRA',
  'APPS',
]

export function InfrastructureField({
  className,
  simplified = false,
}: {
  className?: string
  simplified?: boolean
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    let lastFrame = -Infinity
    const frameInterval = 1000 / (simplified ? 24 : 30)

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const pointer = {
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(
        window.devicePixelRatio || 1,
        simplified ? 1.25 : 1.5
      )

      w = rect.width
      h = rect.height

      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const spherePoint = (
      latitude: number,
      longitude: number,
      radius = 1
    ): Vec => ({
      x: radius * Math.cos(latitude) * Math.cos(longitude),
      y: radius * Math.sin(latitude),
      z: radius * Math.cos(latitude) * Math.sin(longitude),
    })

    const segments = simplified ? 28 : 48
    const latCount = simplified ? 6 : 12
    const lonCount = simplified ? 10 : 20

    const curves: { points: Vec[]; color: string }[] = []

    for (let i = 1; i < latCount; i++) {
      const lat = -Math.PI / 2 + (i / latCount) * Math.PI
      curves.push({
        color: ELECTRIC_CYAN,
        points: Array.from(
          { length: segments + 1 },
          (_, j) => spherePoint(lat, (j / segments) * TAU)
        ),
      })
    }

    for (let i = 0; i < lonCount; i++) {
      const lon = (i / lonCount) * TAU
      curves.push({
        color: CYAN,
        points: Array.from(
          { length: segments + 1 },
          (_, j) => spherePoint(
            -Math.PI / 2 + (j / segments) * Math.PI,
            lon
          )
        ),
      })
    }

    const draw = (time: number) => {
      if (!w || !h || !visible || document.hidden) return

      if (!reduced && time - lastFrame < frameInterval - 1) {
        raf = requestAnimationFrame(draw)
        return
      }

      lastFrame = time

      const t = reduced ? 2 : time / 1000

      pointer.x += (pointer.tx - pointer.x) * 0.045
      pointer.y += (pointer.ty - pointer.y) * 0.045

      ctx.clearRect(0, 0, w, h)

      const cx = w * 0.5
      const cy = h * 0.48
      const R = Math.min(w, h) * 0.29

      const yaw = t * 0.16 + pointer.x * 0.3
      const tilt = -0.24 + pointer.y * 0.2

      const cosYaw = Math.cos(yaw)
      const sinYaw = Math.sin(yaw)
      const cosTilt = Math.cos(tilt)
      const sinTilt = Math.sin(tilt)

      const project = (v: Vec) => {
        const x1 =
          v.x * cosYaw -
          v.z * sinYaw

        const z1 =
          v.x * sinYaw +
          v.z * cosYaw

        const y2 =
          v.y * cosTilt -
          z1 * sinTilt

        const z2 =
          v.y * sinTilt +
          z1 * cosTilt

        const s = 4 / (4 + z2)

        return {
          x: cx + x1 * R * s,
          y: cy + y2 * R * s,
          z: z2,
          s,
        }
      }

      // Ambient holographic glow

      const ambient = ctx.createRadialGradient(
        cx, cy, 0,
        cx, cy, R * 1.8
      )

      ambient.addColorStop(0, `rgba(${ELECTRIC_CYAN},0.13)`)
      ambient.addColorStop(0.45, `rgba(${CYAN},0.06)`)
      ambient.addColorStop(1, `rgba(${ELECTRIC_CYAN},0)`)

      ctx.fillStyle = ambient
      ctx.fillRect(0, 0, w, h)

      // Three-dimensional sphere surface

      const surface = ctx.createRadialGradient(
        cx - R * 0.3,
        cy - R * 0.35,
        R * 0.05,
        cx,
        cy,
        R * 1.04
      )

      surface.addColorStop(0, `rgba(${CYAN},0.16)`)
      surface.addColorStop(0.6, `rgba(${ELECTRIC_CYAN},0.05)`)
      surface.addColorStop(1, `rgba(${ELECTRIC_CYAN},0.02)`)

      ctx.fillStyle = surface
      ctx.beginPath()
      ctx.arc(cx, cy, R * 1.03, 0, TAU)
      ctx.fill()

      // Wireframe line renderer

      const drawCurve = (
        points: Vec[],
        color: string
      ) => {
        const projected = points.map(project)
        const buckets = 4

        for (let bucket = 0; bucket < buckets; bucket++) {
          const depth = (bucket + 0.5) / buckets

          ctx.strokeStyle =
            `rgba(${color},${0.10 + depth * 0.48})`

          ctx.lineWidth = 0.65 + depth * 0.55
          ctx.beginPath()

          for (let i = 1; i < projected.length; i++) {
            const a = projected[i - 1]
            const b = projected[i]

            const d = Math.max(
              0,
              Math.min(1, (1 - b.z) / 2)
            )

            const index = Math.min(
              buckets - 1,
              Math.floor(d * buckets)
            )

            if (index !== bucket) continue

            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
          }

          ctx.stroke()
        }
      }

      for (const curve of curves) {
        drawCurve(curve.points, curve.color)
      }

      // Orbital rings

      for (let ring = 0; ring < 3; ring++) {
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(-0.55 + ring * 0.65)

        ctx.strokeStyle =
          `rgba(${ring === 1 ? CYAN : ELECTRIC_CYAN},0.35)`

        ctx.lineWidth = 1.1

        ctx.beginPath()
        ctx.ellipse(
          0,
          0,
          R * (1.35 + ring * 0.13),
          R * (0.38 + ring * 0.12),
          0,
          0,
          TAU
        )
        ctx.stroke()

        // Orbiting energy particles

        for (let j = 0; j < 3; j++) {
          const a =
            t * (0.45 + ring * 0.1) +
            (j / 3) * TAU

          const x =
            Math.cos(a) * R * (1.35 + ring * 0.13)

          const y =
            Math.sin(a) * R * (0.38 + ring * 0.12)

          ctx.shadowBlur = simplified ? 0 : 8
          ctx.shadowColor = `rgb(${CYAN})`
          ctx.fillStyle = `rgb(${CYAN})`

          ctx.beginPath()
          ctx.arc(x, y, 2.4, 0, TAU)
          ctx.fill()
        }

        ctx.restore()
      }

      // Network nodes across the sphere

      const nodeCount = simplified ? 24 : 65

      for (let i = 0; i < nodeCount; i++) {
        const lat = Math.asin(
          1 - (2 * (i + 0.5)) / nodeCount
        )

        const lon = i * 2.39996323
        const p = project(spherePoint(lat, lon))

        const depth = (1 - p.z) / 2
        const pulse =
          0.65 + Math.sin(t * 2 + i) * 0.35

        const alpha = Math.max(
          0.15,
          Math.min(1, depth * pulse + 0.2)
        )

        ctx.shadowBlur = simplified ? 0 : 8
        ctx.shadowColor = `rgb(${ELECTRIC_CYAN})`
        ctx.fillStyle = `rgba(${ELECTRIC_CYAN},${alpha})`

        ctx.beginPath()
        ctx.arc(
          p.x,
          p.y,
          (i % 7 === 0 ? 2.5 : 1.3) * p.s,
          0,
          TAU
        )
        ctx.fill()
      }

      ctx.shadowBlur = 0

      // Central intelligence core

      const pulse = 1 + Math.sin(t * 2) * 0.15

      const core = ctx.createRadialGradient(
        cx, cy, 0,
        cx, cy, R * 0.42
      )

      core.addColorStop(0, 'rgba(225,245,255,0.95)')
      core.addColorStop(0.12, `rgba(${ELECTRIC_CYAN},0.8)`)
      core.addColorStop(0.45, `rgba(${CYAN},0.15)`)
      core.addColorStop(1, `rgba(${ELECTRIC_CYAN},0)`)

      ctx.fillStyle = core
      ctx.beginPath()
      ctx.arc(cx, cy, R * 0.42, 0, TAU)
      ctx.fill()

      ctx.strokeStyle = `rgba(${ELECTRIC_CYAN},0.8)`
      ctx.lineWidth = 1.2

      for (let i = 0; i < 3; i++) {
        ctx.beginPath()
        ctx.arc(
          cx,
          cy,
          (9 + i * 7) * pulse,
          0,
          TAU
        )
        ctx.stroke()
      }

      // Floating technology labels

      SYSTEMS.forEach((label, i) => {
        const a = (i / SYSTEMS.length) * TAU - 0.5

        const x = cx + Math.cos(a) * R * 1.32
        const y = cy + Math.sin(a) * R * 1.32

        const innerX = cx + Math.cos(a) * R * 0.9
        const innerY = cy + Math.sin(a) * R * 0.9

        ctx.strokeStyle = `rgba(${CYAN},0.45)`
        ctx.lineWidth = 0.8

        ctx.beginPath()
        ctx.moveTo(innerX, innerY)
        ctx.lineTo(x, y)
        ctx.stroke()

        ctx.fillStyle = `rgb(${ELECTRIC_CYAN})`
        ctx.shadowBlur = simplified ? 0 : 6
        ctx.shadowColor = `rgb(${ELECTRIC_CYAN})`

        ctx.beginPath()
        ctx.arc(x, y, 3, 0, TAU)
        ctx.fill()

        ctx.shadowBlur = 0

        // Moving data signal

        const progress = (t * 0.45 + i / 6) % 1

        const px = innerX + (x - innerX) * progress
        const py = innerY + (y - innerY) * progress

        ctx.fillStyle = `rgb(${CYAN})`
        ctx.beginPath()
        ctx.arc(px, py, 2, 0, TAU)
        ctx.fill()

        if (!simplified) {
          const text = `${String(i + 1).padStart(2, '0')} / ${label}`

          ctx.font = '10px monospace'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'

          const tw = ctx.measureText(text).width + 16
          const lx = Math.max(
            tw / 2 + 4,
            Math.min(w - tw / 2 - 4, x)
          )

          const ly = y - 16

          ctx.fillStyle = 'rgba(20,35,49,0.88)'
          ctx.fillRect(lx - tw / 2, ly - 10, tw, 20)

          ctx.strokeStyle = `rgba(${CYAN},0.45)`
          ctx.strokeRect(lx - tw / 2, ly - 10, tw, 20)

          ctx.fillStyle = '#C3D0DC'
          ctx.fillText(text, lx, ly)
        }
      })

      if (!reduced && visible) {
        raf = requestAnimationFrame(draw)
      }
    }

    const onPointer = (e: PointerEvent) => {
      if (reduced || simplified || !visible || e.pointerType !== 'mouse') return

      pointer.tx =
        (e.clientX / window.innerWidth - 0.5) * 2

      pointer.ty =
        (e.clientY / window.innerHeight - 0.5) * 2
    }

    const start = () => {
      cancelAnimationFrame(raf)
      lastFrame = -Infinity
      if (visible && w > 0 && h > 0 && !document.hidden) {
        raf = requestAnimationFrame(draw)
      }
    }

    const ro = new ResizeObserver(() => {
      resize()
      start()
    })

    ro.observe(canvas)
    document.addEventListener('visibilitychange', start)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      start()
    })

    io.observe(canvas)

    resize()
    start()

    window.addEventListener(
      'pointermove',
      onPointer,
      { passive: true }
    )

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      document.removeEventListener('visibilitychange', start)
      io.disconnect()

      window.removeEventListener(
        'pointermove',
        onPointer
      )
    }
  }, [simplified])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn('block', className)}
    />
  )
}

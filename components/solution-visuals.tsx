
import type { ReactNode } from 'react'

const stroke = 'currentColor'

// Keep SVG values consistent between server and browser.
function stable(value: number): number {
  return Number(value.toFixed(4))
}

export function GridVisual() {
  const lit = new Set([3, 8, 9, 14, 20, 21])

  return (
    <svg viewBox="0 0 200 140" className="size-full" aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => {
        const x = 20 + (i % 7) * 24
        const y = 18 + Math.floor(i / 7) * 28

        return (
          <rect
            key={i}
            x={x}
            y={y}
            width="16"
            height="16"
            rx="3"
            fill={lit.has(i) ? 'var(--signal)' : 'none'}
            stroke={lit.has(i) ? 'none' : stroke}
            strokeOpacity="0.25"
            className={
              lit.has(i)
                ? 'origin-center transition-opacity duration-700 group-hover:opacity-40'
                : ''
            }
          />
        )
      })}
    </svg>
  )
}

export function RadarVisual() {
  return (
    <svg viewBox="0 0 200 140" className="size-full" aria-hidden="true">
      {[18, 34, 50, 66].map((r) => (
        <circle
          key={r}
          cx="100"
          cy="70"
          r={r}
          fill="none"
          stroke={stroke}
          strokeOpacity="0.2"
        />
      ))}

      <line
        x1="100"
        y1="0"
        x2="100"
        y2="140"
        stroke={stroke}
        strokeOpacity="0.1"
      />

      <line
        x1="20"
        y1="70"
        x2="180"
        y2="70"
        stroke={stroke}
        strokeOpacity="0.1"
      />

      <g className="origin-[100px_70px] animate-[spin_6s_linear_infinite] group-hover:animate-[spin_2s_linear_infinite] motion-reduce:animate-none">
        <path
          d="M100 70 L100 4 A66 66 0 0 1 157 37 Z"
          fill="var(--signal)"
          fillOpacity="0.12"
        />

        <line
          x1="100"
          y1="70"
          x2="100"
          y2="4"
          stroke="var(--signal)"
        />
      </g>

      <circle cx="132" cy="48" r="3" fill="var(--signal)" />
      <circle cx="72" cy="96" r="2.5" fill="var(--pulse)" />
    </svg>
  )
}

export function ShieldVisual() {
  return (
    <svg viewBox="0 0 200 140" className="size-full" aria-hidden="true">
      {[56, 44, 32, 20].map((s, i) => (
        <rect
          key={s}
          x={100 - s}
          y={70 - s}
          width={s * 2}
          height={s * 2}
          rx="4"
          fill="none"
          stroke={i === 3 ? 'var(--signal)' : stroke}
          strokeOpacity={i === 3 ? 1 : stable(0.18 + i * 0.08)}
          transform="rotate(45 100 70)"
          className="transition-transform duration-700"
          style={{ transformOrigin: '100px 70px' }}
        />
      ))}

      <circle cx="100" cy="70" r="5" fill="var(--signal)" />
    </svg>
  )
}

export function TransformVisual() {
  return (
    <svg viewBox="0 0 200 140" className="size-full" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => {
        const r = stable(2 + i * 3.2)
        const x = 24 + i * 38

        return (
          <rect
            key={i}
            x={x - 14}
            y={56}
            width="28"
            height="28"
            rx={r}
            fill={i === 4 ? 'var(--signal)' : 'none'}
            stroke={stroke}
            strokeOpacity={i === 4 ? 0 : 0.3}
            className="transition-transform duration-700 group-hover:-translate-y-2"
            style={{ transitionDelay: `${i * 60}ms` }}
          />
        )
      })}

      <line
        x1="10"
        y1="110"
        x2="190"
        y2="110"
        stroke={stroke}
        strokeOpacity="0.15"
      />

      <line
        x1="10"
        y1="110"
        x2="150"
        y2="110"
        stroke="var(--signal)"
        strokeOpacity="0.8"
        className="origin-left scale-x-50 transition-transform duration-1000 group-hover:scale-x-100"
      />
    </svg>
  )
}

export function NeuralVisual() {
  const layers = [
    [30, 70, 110],
    [20, 50, 80, 110, 125],
    [40, 70, 100],
    [70],
  ]

  const xs = [30, 80, 130, 175]
  const lines: ReactNode[] = []

  layers.forEach((layer, li) => {
    if (li === layers.length - 1) return

    layer.forEach((y1, a) =>
      layers[li + 1].forEach((y2, b) =>
        lines.push(
          <line
            key={`${li}-${a}-${b}`}
            x1={xs[li]}
            y1={y1}
            x2={xs[li + 1]}
            y2={y2}
            stroke={stroke}
            strokeOpacity="0.12"
          />,
        ),
      ),
    )
  })

  return (
    <svg viewBox="0 0 200 140" className="size-full" aria-hidden="true">
      {lines}

      <path
        d="M30 70 L80 50 L130 70 L175 70"
        fill="none"
        stroke="var(--signal)"
        strokeWidth="1.5"
        strokeDasharray="200"
        strokeDashoffset="200"
        className="transition-[stroke-dashoffset] duration-1000 group-hover:[stroke-dashoffset:0]"
      />

      {layers.map((layer, li) =>
        layer.map((y, i) => (
          <circle
            key={`${li}-${i}`}
            cx={xs[li]}
            cy={y}
            r={li === 3 ? 5 : 3}
            fill={li === 3 ? 'var(--signal)' : 'var(--ink)'}
            stroke={stroke}
            strokeOpacity="0.5"
          />
        )),
      )}
    </svg>
  )
}

export function CycleVisual() {
  return (
    <svg viewBox="0 0 200 140" className="size-full" aria-hidden="true">
      {Array.from({ length: 48 }, (_, i) => {
        const a = (i / 48) * Math.PI * 2
        const r1 = i % 4 === 0 ? 46 : 50

        const x1 = stable(100 + Math.cos(a) * r1)
        const y1 = stable(70 + Math.sin(a) * r1)
        const x2 = stable(100 + Math.cos(a) * 56)
        const y2 = stable(70 + Math.sin(a) * 56)

        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={stroke}
            strokeOpacity={i % 4 === 0 ? 0.5 : 0.18}
          />
        )
      })}

      <g className="origin-[100px_70px] animate-[spin_12s_linear_infinite] group-hover:animate-[spin_3s_linear_infinite] motion-reduce:animate-none">
        <circle
          cx="100"
          cy="30"
          r="4"
          fill="var(--signal)"
        />
      </g>

      <circle
        cx="100"
        cy="70"
        r="30"
        fill="none"
        stroke="var(--pulse)"
        strokeOpacity="0.3"
        strokeDasharray="2 5"
      />
    </svg>
  )
}

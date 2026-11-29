import { geoContains, geoMercator, geoPath } from 'd3-geo'
import type { Feature, Geometry } from 'geojson'
import { feature } from 'topojson-client'
import world from 'world-atlas/countries-50m.json'

type Topology = Parameters<typeof feature>[0]
type TopoObject = Parameters<typeof feature>[1]

const WIDTH = 400
const HEIGHT = 440
const STEP = 7

function buildMap() {
  const topo = world as unknown as Topology
  const countries = feature(topo, topo.objects.countries as TopoObject) as unknown as {
    features: Feature<Geometry>[]
  }
  const india = countries.features.find((f) => String(f.id) === '356')
  if (!india) return null

  const projection = geoMercator().fitSize([WIDTH, HEIGHT], india)
  const path = geoPath(projection)
  const dots: [number, number][] = []
  for (let y = STEP / 2; y < HEIGHT; y += STEP) {
    for (let x = STEP / 2; x < WIDTH; x += STEP) {
      const coords = projection.invert?.([x, y])
      if (coords && geoContains(india, coords)) dots.push([x, y])
    }
  }
  const city = (lon: number, lat: number) => projection([lon, lat]) as [number, number]
  return {
    outline: path(india) ?? '',
    dots,
    cities: [city(72.88, 19.08), city(77.21, 28.61), city(77.59, 12.97), city(88.36, 22.57), city(80.27, 13.08), city(78.49, 17.39)],
  }
}

const MAP = buildMap()

export function IndiaMap({ className }: { className?: string }) {
  if (!MAP) return null
  const [hub] = MAP.cities
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className={className} role="img" aria-label="Dotted map of India">
      <path d={MAP.outline} fill="none" stroke="var(--paper)" strokeOpacity="0.15" strokeWidth="0.8" />
      {MAP.dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.3" fill="var(--paper)" fillOpacity="0.28" />
      ))}
      {MAP.cities.slice(1).map(([x, y], i) => (
        <line
          key={i}
          x1={hub[0]}
          y1={hub[1]}
          x2={x}
          y2={y}
          stroke="var(--signal)"
          strokeOpacity="0.35"
          strokeWidth="0.8"
          strokeDasharray="3 4"
        />
      ))}
      {MAP.cities.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="8" fill="var(--signal)" fillOpacity="0.12" className="animate-pulse" />
          <circle cx={x} cy={y} r="3" fill="var(--signal)" />
        </g>
      ))}
    </svg>
  )
}

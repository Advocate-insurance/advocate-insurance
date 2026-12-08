'use client'

import { CldImage } from 'next-cloudinary'

// Approximate pixel coordinates on the 1263x582 map.png, centered on Nigeria's
// hub position, with one destination point per labelled region on the map.
const NIGERIA = { x: 620, y: 205 }

const DESTINATIONS: { x: number; y: number }[] = [
  { x: 128, y: 168 }, // Europe
  { x: 255, y: 265 }, // North America
  { x: 612, y: 372 }, // South America
  { x: 400, y: 462 }, // Africa
  { x: 955, y: 318 }, // Middle East
  { x: 1080, y: 520 }, // Asia
]

function arcPath(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2
  const my = Math.min(y1, y2) - 80
  return `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`
}

export function WorldMap() {
  return (
    <div className="relative aspect-[1263/582] overflow-hidden rounded-sm border border-white/10">
      <CldImage
        src="advocate-insurance/map"
        alt="AIB global market reach, centered on Nigeria"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <svg
        viewBox="0 0 1263 582"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {DESTINATIONS.map((d, i) => {
          const id = `aib-route-${i}`
          return (
            <g key={id}>
              <path id={id} d={arcPath(NIGERIA.x, NIGERIA.y, d.x, d.y)} fill="none" stroke="none" />
              <circle r="4.5" fill="#f6b93b" opacity="0.95">
                <animateMotion
                  dur="4.5s"
                  begin={`${i * 0.7}s`}
                  repeatCount="indefinite"
                  rotate="auto"
                >
                  <mpath href={`#${id}`} />
                </animateMotion>
                <animate
                  attributeName="opacity"
                  values="0;1;1;0"
                  keyTimes="0;0.1;0.85;1"
                  dur="4.5s"
                  begin={`${i * 0.7}s`}
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

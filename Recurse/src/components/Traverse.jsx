import { useId, useMemo } from 'react'
import { formatDistance, traverse } from '../lib/journey'

const W = 640
const H = 150
const POINTS = 81

/** A repeatable ground profile for one leg of the drive, so the terrain never jumps around. */
function terrain(seed) {
  const wave = (x, f, p) => Math.sin(x * f + p)
  return Array.from({ length: POINTS }, (_, i) => {
    const x = i / (POINTS - 1)
    const y = 0.5 + 0.2 * wave(x, 5 + seed, seed * 2.1) + 0.11 * wave(x, 13 + seed * 2, seed) + 0.05 * wave(x, 31, seed * 4.7)
    return Math.max(0.08, Math.min(0.92, y))
  })
}

/**
 * The drive so far, drawn like a rover's elevation plot: ground covered is solid, ground ahead
 * is dotted. Each leg ends where a real rover's mission did.
 */
export default function Traverse({ xp = 0, compact = false }) {
  const id = useId()
  const t = traverse(xp)
  const leg = t.passed.length
  const ground = useMemo(() => terrain(leg + 1), [leg])
  const x = (i) => 12 + (i / (POINTS - 1)) * (W - 24)
  const y = (v) => H - 26 - v * (H - 62)
  const path = ground.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ')
  const at = Math.max(0.015, Math.min(0.985, t.ratio)) * (POINTS - 1)
  const low = Math.floor(at)
  const mix = at - low
  const rx = x(at)
  const ry = y(ground[low] * (1 - mix) + (ground[low + 1] ?? ground[low]) * mix)
  const ahead = y(ground[Math.min(POINTS - 1, low + 1)]) - y(ground[low])
  const tilt = (Math.atan2(ahead, x(1) - x(0)) * 180) / Math.PI

  return (
    <figure className={`traverse${compact ? ' compact' : ''}`}>
      <figcaption className="traverse-head">
        <span className="traverse-distance">{formatDistance(t.meters)}</span>
        <span className="traverse-next">
          {t.next ? <><strong>{formatDistance(t.left)}</strong> to pass {t.next.name}</> : 'Farther than Opportunity ever drove'}
        </span>
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Your rover has driven ${formatDistance(t.meters)}.${t.next ? ` ${formatDistance(t.left)} to pass ${t.next.name}.` : ''}`}>
        <defs>
          <clipPath id={`${id}-done`}><rect x="0" y="0" width={rx} height={H} /></clipPath>
        </defs>
        <g className="traverse-grid">
          {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={12 + g * (W - 24)} x2={12 + g * (W - 24)} y1="16" y2={H - 14} />)}
        </g>
        <path d={path} className="traverse-ahead" />
        <path d={`${path} L${x(POINTS - 1)} ${H - 14} L12 ${H - 14} Z`} className="traverse-fill" clipPath={`url(#${id}-done)`} />
        <path d={path} className="traverse-done" clipPath={`url(#${id}-done)`} />
        <line x1="12" x2={W - 12} y1={H - 14} y2={H - 14} className="traverse-base" />
        {t.next && (
          <g className="traverse-flag" transform={`translate(${x(POINTS - 1)} ${y(ground[POINTS - 1])})`}>
            <line x1="0" y1="0" x2="0" y2="-26" />
            <path d="M0 -26 L-18 -20 L0 -14 Z" />
          </g>
        )}
        <g className="traverse-rover" transform={`translate(${rx.toFixed(1)} ${ry.toFixed(1)}) rotate(${tilt.toFixed(1)})`}>
          <circle cx="-13" cy="-4" r="4.5" />
          <circle cx="0" cy="-4" r="4.5" />
          <circle cx="13" cy="-4" r="4.5" />
          <path d="M-15 -11 H15 V-18 H-15 Z" className="body" />
          <path d="M9 -18 V-32 M4 -32 H15" className="mast" />
        </g>
      </svg>
      {!compact && t.last && <p className="xsmall subtle traverse-last">You passed {t.last.name}, which drove {formatDistance(t.last.meters)} on {t.last.place}.</p>}
    </figure>
  )
}

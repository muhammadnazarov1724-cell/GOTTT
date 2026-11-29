import type { CSSProperties } from 'react'
import type { RealmEffect } from '../data/house-atmospheres'
const particles = Array.from({ length: 26 }, (_, i) => ({
  left: `${(i * 37 + 9) % 100}%`,
  delay: `-${(i * 1.7) % 19}s`,
  duration: `${8 + ((i * 7) % 13)}s`,
  size: `${2 + ((i * 3) % 5)}px`,
  drift: `${(i % 2 ? 1 : -1) * (35 + ((i * 13) % 80))}px`,
}))
export default function RealmEffects({ effect }: { effect: RealmEffect }) {
  return (
    <div
      className={`realm-effects realm-effects-${effect}`}
      aria-hidden="true"
      data-realm-effect={effect}
    >
      <div className="realm-particles">
        {particles.map((p, i) => (
          <span
            key={i}
            style={
              {
                '--particle-x': p.left,
                '--particle-delay': p.delay,
                '--particle-duration': p.duration,
                '--particle-size': p.size,
                '--particle-drift': p.drift,
              } as CSSProperties
            }
          />
        ))}
      </div>
      {(effect === 'rain' || effect === 'sea') && <div className="realm-lightning" />}
      {(effect === 'sea' || effect === 'river') && (
        <svg className="realm-waves" viewBox="0 0 1440 180" preserveAspectRatio="none">
          <path d="M-100 95Q80 35 260 95T620 95T980 95T1340 95T1700 95V200H-100Z" />
          <path d="M-100 125Q80 75 260 125T620 125T980 125T1340 125T1700 125V200H-100Z" />
          <path d="M-100 150Q80 110 260 150T620 150T980 150T1340 150T1700 150V200H-100Z" />
        </svg>
      )}
      {effect === 'clouds' && (
        <div className="realm-cloud-banks">
          <span />
          <span />
        </div>
      )}
    </div>
  )
}

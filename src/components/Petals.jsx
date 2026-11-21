import { useMemo } from 'react'

// CSS-animated falling rose petals (and the odd leaf).
export default function Petals({ count = 18, fixed = true }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 14,
        duration: 11 + Math.random() * 12,
        delay: -Math.random() * 22,
        drift: (Math.random() - 0.5) * 220,
        kind: ['blush', 'rose', 'cream', 'blush', 'leaf'][i % 5],
      })),
    [count]
  )

  return (
    <div className={`petals ${fixed ? 'fixed' : ''}`} aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className={`petal ${p.kind}`}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.85,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--drift': `${p.drift}px`,
          }}
        />
      ))}
    </div>
  )
}

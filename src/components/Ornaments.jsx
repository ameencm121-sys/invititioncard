// Gold-foil line ornaments in the style of letterpress wedding stationery.
// Strokes use currentColor so CSS decides the foil colour.

// Thin rule with a symmetric scroll motif in the middle.
export function Flourish({ className = '' }) {
  return (
    <svg className={`flourish ${className}`} viewBox="0 0 240 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round">
        <path d="M6 12 H94 M146 12 H234" />
        <path d="M96 12 C104 12 106 5 112 5 C116 5 117 9 114 10.5 C112 11.5 110 10 111 8.5" />
        <path d="M144 12 C136 12 134 5 128 5 C124 5 123 9 126 10.5 C128 11.5 130 10 129 8.5" />
        <path d="M100 12 C108 12 110 19 115 19 C118 19 119 16 117 14.5" />
        <path d="M140 12 C132 12 130 19 125 19 C122 19 121 16 123 14.5" />
      </g>
      <path d="M120 5.5 L123.5 12 L120 18.5 L116.5 12Z" fill="currentColor" />
      <circle cx="90" cy="12" r="1.6" fill="currentColor" />
      <circle cx="150" cy="12" r="1.6" fill="currentColor" />
    </svg>
  )
}

const leafPath = (len, w = 0.32) => {
  const h = len * w
  return `M0 0 C ${len * 0.3} ${-h} ${len * 0.7} ${-h} ${len} 0 C ${len * 0.7} ${h} ${len * 0.3} ${h} 0 0Z M0 0 L ${len * 0.92} 0`
}
const petalPath = (r, w = 0.62) =>
  `M0 0 C ${-r * w} ${-r * 0.25} ${-r * w} ${-r * 0.95} 0 ${-r} C ${r * w} ${-r * 0.95} ${r * w} ${-r * 0.25} 0 0Z`

function LineFlower({ x, y, r, n = 6, rot = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {Array.from({ length: n }, (_, i) => (
        <path key={i} d={petalPath(r)} transform={`rotate(${(i * 360) / n})`} />
      ))}
      <circle r={r * 0.18} fill="currentColor" />
    </g>
  )
}

// Botanical sprig drawn as a single-weight gold line illustration.
export function GoldSprig({ className = '' }) {
  const leaves = [
    [34, 132, -150, 22], [38, 124, -20, 20], [46, 108, -140, 20], [52, 98, -30, 22],
    [60, 84, -150, 18], [64, 74, -40, 18], [66, 98, 20, 16], [82, 86, -60, 15],
    [30, 108, -165, 14], [20, 98, -130, 12],
  ]
  return (
    <svg className={`gold-sprig ${className}`} viewBox="0 0 120 160" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 156 C40 120 54 90 78 44" />
        <path d="M50 102 C64 94 80 88 95 72" />
        <path d="M40 118 C32 106 22 98 12 92" />
        {leaves.map(([x, y, a, l], i) => (
          <path key={i} d={leafPath(l)} transform={`translate(${x} ${y}) rotate(${a})`} />
        ))}
        <LineFlower x={78} y={40} r={17} rot={8} />
        <LineFlower x={78} y={40} r={9} n={5} rot={36} />
        <LineFlower x={96} y={70} r={10} n={5} rot={-12} />
        <path d="M12 92 C6 88 6 80 12 78 C18 80 18 88 12 92Z" />
      </g>
    </svg>
  )
}

// "A | Z" monogram with a gold sprig, as on the front of a folded card.
export function Monogram({ a, b, className = '' }) {
  return (
    <div className={`monogram ${className}`} aria-label={`${a} and ${b}`}>
      <span className="mono-a">{a}</span>
      <span className="mono-line" />
      <span className="mono-b">{b}</span>
      <GoldSprig className="mono-sprig" />
    </div>
  )
}

// Gold wax seal.
export function WaxSeal({ a, b, className = '' }) {
  return (
    <span className={`wax-seal ${className}`}>
      <span className="wax-text">
        {a}
        <i />
        {b}
      </span>
    </span>
  )
}

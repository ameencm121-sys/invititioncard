// Hand-built SVG botanical library: roses, jasmine, leaves, eucalyptus,
// bouquets, garlands, wreaths and a floral arch with fairy lights.

const TONES = {
  blush: ['#e6a4a2', '#fde9e4'],
  rose: ['#c86f78', '#f3b8b3'],
  cream: ['#e4cba6', '#fffaf1'],
  peach: ['#e6a07c', '#fde2cf'],
  mauve: ['#9a5768', '#dc9fab'],
  white: ['#e9e2d6', '#ffffff'],
  wine: ['#4f0a17', '#a3233a'],
  ivory: ['#e6d6bd', '#fffdf7'],
}

export function FloraDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {Object.entries(TONES).map(([k, [base, tip]]) => (
          <linearGradient key={k} id={`p-${k}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor={base} />
            <stop offset="1" stopColor={tip} />
          </linearGradient>
        ))}
        <linearGradient id="leafA" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4f6b4c" />
          <stop offset="1" stopColor="#9db38b" />
        </linearGradient>
        <linearGradient id="leafB" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#748b6b" />
          <stop offset="1" stopColor="#c6d2b4" />
        </linearGradient>
        <linearGradient id="leafEuc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7f9a8b" />
          <stop offset="1" stopColor="#cddbd1" />
        </linearGradient>
        <radialGradient id="bulb">
          <stop offset="0" stopColor="#fffbe8" />
          <stop offset="0.45" stopColor="#ffe6a3" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lanternGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a87b2f" />
          <stop offset="0.45" stopColor="#f3dc9f" />
          <stop offset="1" stopColor="#9a6e28" />
        </linearGradient>
        <radialGradient id="lanternGlow" cx="0.5" cy="0.7" r="0.7">
          <stop offset="0" stopColor="#fff6d6" />
          <stop offset="0.5" stopColor="#ffd77e" />
          <stop offset="1" stopColor="#d48d2e" />
        </radialGradient>
        <linearGradient id="archIvory" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffcf5" />
          <stop offset="0.6" stopColor="#f8efdf" />
          <stop offset="1" stopColor="#ecdcbf" />
        </linearGradient>
        <linearGradient id="archMist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3e3c2" stopOpacity="0" />
          <stop offset="1" stopColor="#e2c48d" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="mosqueFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe0c0" stopOpacity="0.55" />
          <stop offset="1" stopColor="#dcc394" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b8904f" />
          <stop offset="0.5" stopColor="#f0d9a4" />
          <stop offset="1" stopColor="#b8904f" />
        </linearGradient>
      </defs>
    </svg>
  )
}

const petal = (r, w = 0.62) =>
  `M0 0 C ${-r * w} ${-r * 0.25} ${-r * w} ${-r * 0.95} 0 ${-r} C ${r * w} ${-r * 0.95} ${r * w} ${-r * 0.25} 0 0Z`

export function Rose({ x = 0, y = 0, r = 40, tone = 'blush', rot = 0 }) {
  const layers = [
    { n: 7, s: 1, off: 0, w: 0.7 },
    { n: 6, s: 0.8, off: 26, w: 0.66 },
    { n: 5, s: 0.6, off: 8, w: 0.62 },
    { n: 4, s: 0.4, off: 45, w: 0.6 },
  ]
  const dark = TONES[tone][0]
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {layers.map((L, li) =>
        Array.from({ length: L.n }, (_, i) => (
          <path
            key={`${li}-${i}`}
            d={petal(r * L.s, L.w)}
            fill={`url(#p-${tone})`}
            stroke={dark}
            strokeOpacity="0.35"
            strokeWidth="0.6"
            transform={`rotate(${L.off + (i * 360) / L.n})`}
          />
        ))
      )}
      <circle r={r * 0.16} fill={dark} opacity="0.75" />
      <path
        d={`M0 ${-r * 0.1} a ${r * 0.1} ${r * 0.1} 0 1 1 ${-r * 0.1} ${r * 0.12}`}
        fill="none"
        stroke="#fff"
        strokeOpacity="0.5"
        strokeWidth="1"
      />
    </g>
  )
}

// Jasmine / blossom: five soft petals with a golden centre.
export function Blossom({ x = 0, y = 0, r = 20, tone = 'white', rot = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {Array.from({ length: 5 }, (_, i) => (
        <path
          key={i}
          d={petal(r, 0.5)}
          fill={`url(#p-${tone})`}
          stroke={TONES[tone][0]}
          strokeOpacity="0.5"
          strokeWidth="0.6"
          transform={`rotate(${i * 72})`}
        />
      ))}
      <circle r={r * 0.2} fill="#e8c06a" />
      <circle r={r * 0.09} fill="#c99a3f" />
    </g>
  )
}

export function Bud({ x = 0, y = 0, r = 12, tone = 'rose', rot = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M0 0 L0 ${r * 1.6}`} stroke="#6f8a64" strokeWidth="1.4" />
      <path d={petal(r, 0.55)} fill={`url(#p-${tone})`} stroke={TONES[tone][0]} strokeOpacity="0.5" strokeWidth="0.6" />
      <path d={`M0 ${r * 0.1} q ${-r * 0.5} ${-r * 0.2} ${-r * 0.55} ${-r * 0.7} q ${r * 0.35} ${r * 0.2} ${r * 0.55} ${r * 0.7}z`} fill="url(#leafB)" />
      <path d={`M0 ${r * 0.1} q ${r * 0.5} ${-r * 0.2} ${r * 0.55} ${-r * 0.7} q ${-r * 0.35} ${r * 0.2} ${-r * 0.55} ${r * 0.7}z`} fill="url(#leafA)" />
    </g>
  )
}

export function Leaf({ x = 0, y = 0, len = 60, angle = 0, fill = 'leafA', w = 0.28 }) {
  const h = len * w
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path
        d={`M0 0 C ${len * 0.3} ${-h} ${len * 0.75} ${-h} ${len} 0 C ${len * 0.75} ${h} ${len * 0.3} ${h} 0 0Z`}
        fill={`url(#${fill})`}
      />
      <path d={`M0 0 Q ${len * 0.5} ${-h * 0.12} ${len * 0.95} 0`} stroke="#fff" strokeOpacity="0.35" strokeWidth="0.8" fill="none" />
    </g>
  )
}

export function Eucalyptus({ x = 0, y = 0, len = 140, angle = 0 }) {
  const leaves = []
  for (let t = 0.12, i = 0; t <= 1; t += 0.11, i++) {
    const side = i % 2 ? 1 : -1
    const rr = 11 - t * 4
    leaves.push(<ellipse key={i} cx={t * len} cy={side * (rr + 1)} rx={rr} ry={rr * 0.88} fill="url(#leafEuc)" stroke="#6d8879" strokeOpacity="0.35" strokeWidth="0.6" />)
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={`M0 0 Q ${len * 0.5} -6 ${len} 0`} stroke="#7d9280" strokeWidth="1.5" fill="none" />
      {leaves}
    </g>
  )
}

export function Filler({ points }) {
  return (
    <g>
      {points.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill="#fff" stroke="#e2d6c4" strokeWidth="0.6" />
          <circle cx={x} cy={y} r={r * 0.35} fill="#f1dfb5" />
        </g>
      ))}
    </g>
  )
}

const PALETTES = {
  blush: ['blush', 'rose', 'cream', 'white'],
  peach: ['peach', 'blush', 'cream', 'white'],
  mauve: ['rose', 'mauve', 'blush', 'white'],
  cream: ['cream', 'blush', 'white', 'peach'],
  wine: ['wine', 'wine', 'ivory', 'white'],
}

// Radial bouquet — centred in a 400×400 box so it works as a corner piece or a centrepiece.
export function Bouquet({ className = '', style, palette = 'blush' }) {
  const [a, b, c, d] = PALETTES[palette]
  const leafAngles = [-170, -130, -95, -60, -25, 10, 45, 80, 115, 150]
  return (
    <svg className={className} style={style} viewBox="0 0 400 400" aria-hidden="true">
      {leafAngles.map((ang, i) => (
        <Leaf key={i} x={200} y={200} len={120 + (i % 3) * 22} angle={ang} fill={i % 2 ? 'leafB' : 'leafA'} />
      ))}
      <Eucalyptus x={200} y={200} len={175} angle={-40} />
      <Eucalyptus x={200} y={200} len={160} angle={140} />
      <Eucalyptus x={200} y={200} len={150} angle={65} />
      <Filler
        points={[
          [95, 150, 5], [80, 175, 4], [110, 120, 4], [300, 285, 5], [320, 260, 4], [285, 315, 4],
          [300, 110, 4], [130, 300, 5], [112, 320, 4], [325, 150, 3.5],
        ]}
      />
      <Bud x={290} y={95} r={14} tone={b} rot={35} />
      <Bud x={95} y={290} r={13} tone={a} rot={-140} />
      <Blossom x={130} y={135} r={24} tone={d} rot={12} />
      <Blossom x={275} y={275} r={22} tone={d} rot={-8} />
      <Rose x={250} y={160} r={46} tone={b} rot={-18} />
      <Rose x={238} y={252} r={36} tone={c} rot={20} />
      <Rose x={175} y={205} r={64} tone={a} rot={8} />
      <Blossom x={150} y={275} r={18} tone={c} rot={30} />
    </svg>
  )
}

// Horizontal drooping garland with optional fairy lights.
export function Garland({ className = '', lights = true, palette = 'blush' }) {
  const W = 1200
  const sag = 70
  const pt = (t) => {
    const x = t * W
    const y = 20 + sag * 4 * t * (1 - t)
    return [x, y]
  }
  const items = []
  const N = 46
  for (let i = 0; i <= N; i++) {
    const t = i / N
    const [x, y] = pt(t)
    const slope = (Math.atan2(sag * 4 * (1 - 2 * t), W) * 180) / Math.PI
    items.push(
      <Leaf key={`l${i}`} x={x} y={y} len={30 + (i % 3) * 6} angle={slope + (i % 2 ? -50 : 130)} fill={i % 2 ? 'leafA' : 'leafB'} />
    )
  }
  const [a, b, c, d] = PALETTES[palette]
  const flowers = []
  for (let i = 1; i < 12; i++) {
    const t = i / 12
    const [x, y] = pt(t)
    const tone = [a, b, c, a][i % 4]
    flowers.push(
      i % 3 === 0 ? (
        <Blossom key={`f${i}`} x={x} y={y} r={13} tone={d} rot={i * 17} />
      ) : (
        <Rose key={`f${i}`} x={x} y={y} r={i % 2 ? 18 : 14} tone={tone} rot={i * 23} />
      )
    )
  }
  const bulbs = []
  if (lights) {
    for (let i = 0; i < 18; i++) {
      const t = (i + 0.5) / 18
      const x = t * W
      const y = 40 + (sag + 40) * 4 * t * (1 - t)
      bulbs.push(
        <g key={`b${i}`} className="bulb" style={{ animationDelay: `${(i % 6) * 0.4}s` }}>
          <circle cx={x} cy={y} r="11" fill="url(#bulb)" />
          <circle cx={x} cy={y} r="2.6" fill="#fffbe6" />
        </g>
      )
    }
  }
  return (
    <svg className={`garland ${className}`} viewBox={`0 -20 ${W} 190`} preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      {lights && (
        <path
          d={`M0 40 Q ${W / 2} ${40 + (sag + 40) * 2} ${W} 40`}
          stroke="#8a7a5c"
          strokeOpacity="0.6"
          strokeWidth="1"
          fill="none"
        />
      )}
      {bulbs}
      <path d={`M0 20 Q ${W / 2} ${20 + sag * 2} ${W} 20`} stroke="#6b8160" strokeWidth="2.5" fill="none" />
      {items}
      {flowers}
    </svg>
  )
}

// Leafy wreath ring used around monograms.
export function Wreath({ className = '', palette = 'blush' }) {
  const [a, b, , d] = PALETTES[palette]
  const leaves = []
  const N = 30
  for (let i = 0; i < N; i++) {
    const ang = (i / N) * 360
    if (ang > 100 && ang < 150) continue // small gap for an airy look
    const rad = (ang * Math.PI) / 180
    const x = 150 + Math.cos(rad) * 118
    const y = 150 + Math.sin(rad) * 118
    leaves.push(<Leaf key={i} x={x} y={y} len={26 + (i % 3) * 5} angle={ang + 90 + (i % 2 ? 35 : -35)} fill={i % 2 ? 'leafA' : 'leafB'} />)
  }
  return (
    <svg className={className} viewBox="0 0 300 300" aria-hidden="true">
      <circle cx="150" cy="150" r="118" fill="none" stroke="#7b8f6f" strokeWidth="1.5" />
      {leaves}
      <Rose x={70} y={232} r={30} tone={a} rot={10} />
      <Rose x={102} y={258} r={20} tone={b} rot={-20} />
      <Blossom x={44} y={200} r={14} tone={d} />
      <Rose x={238} y={62} r={22} tone={b} rot={30} />
      <Blossom x={262} y={92} r={12} tone={d} />
      <Bud x={210} y={40} r={9} tone={a} rot={-50} />
    </svg>
  )
}

// Floral garden arch with hanging fairy lights.
export function FloralArch({ className = '' }) {
  const W = 600
  const H = 820
  const cx = 300
  const cy = 300
  const R = 240
  const pts = []
  // left post (bottom -> top), arc (left -> right), right post (top -> bottom)
  for (let y = H; y > cy; y -= 26) pts.push([cx - R, y, -90])
  for (let a = 180; a <= 360; a += 7) {
    const rad = (a * Math.PI) / 180
    pts.push([cx + Math.cos(rad) * R, cy + Math.sin(rad) * R, a + 90])
  }
  for (let y = cy; y < H; y += 26) pts.push([cx + R, y, 90])

  const tones = ['blush', 'rose', 'cream', 'peach', 'white']
  return (
    <svg className={className} viewBox={`-60 -60 ${W + 120} ${H + 60}`} aria-hidden="true">
      <path
        d={`M${cx - R} ${H} V${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} V${H}`}
        fill="none"
        stroke="#6b8160"
        strokeWidth="5"
      />
      <path
        d={`M${cx - R + 16} ${H} V${cy} A ${R - 16} ${R - 16} 0 0 1 ${cx + R - 16} ${cy} V${H}`}
        fill="none"
        stroke="url(#goldLine)"
        strokeWidth="1.2"
        opacity="0.8"
      />
      {pts.map(([x, y, a], i) => (
        <g key={i}>
          <Leaf x={x} y={y} len={34 + (i % 3) * 7} angle={a + (i % 2 ? 140 : 40) - 90} fill={i % 2 ? 'leafA' : 'leafB'} />
          <Leaf x={x} y={y} len={26 + (i % 2) * 6} angle={a + (i % 2 ? -40 : 220) - 90} fill="leafB" />
        </g>
      ))}
      {pts.map(([x, y], i) =>
        i % 4 === 0 ? (
          i % 8 === 0 ? (
            <Blossom key={`f${i}`} x={x} y={y} r={13} tone="white" rot={i * 11} />
          ) : (
            <Rose key={`f${i}`} x={x} y={y} r={15} tone={tones[i % tones.length]} rot={i * 19} />
          )
        ) : null
      )}

      {/* fairy light strands draped inside the arch */}
      {[0, 1].map((s) => {
        const y0 = 130 + s * 40
        const x0 = cx - Math.sqrt(R * R - (cy - y0) ** 2) + 8
        const x1 = cx + (cx - x0)
        const dip = 45 + s * 20
        const bulbs = []
        for (let i = 1; i < 11; i++) {
          const t = i / 11
          const bx = x0 + (x1 - x0) * t
          const by = y0 + dip * 4 * t * (1 - t)
          bulbs.push(
            <g key={i} className="bulb" style={{ animationDelay: `${((i + s * 3) % 5) * 0.5}s` }}>
              <circle cx={bx} cy={by} r="10" fill="url(#bulb)" />
              <circle cx={bx} cy={by} r="2.3" fill="#fffbe6" />
            </g>
          )
        }
        return (
          <g key={s}>
            <path d={`M${x0} ${y0} Q ${cx} ${y0 + dip * 2} ${x1} ${y0}`} stroke="#8a7a5c" strokeOpacity="0.5" fill="none" />
            {bulbs}
          </g>
        )
      })}

      {/* bouquets */}
      <svg x={cx - 150} y={-60} width="300" height="300" viewBox="0 0 400 400" overflow="visible">
        <Bouquet palette="blush" />
      </svg>
      <svg x={-30} y={130} width="190" height="190" viewBox="0 0 400 400" overflow="visible">
        <Bouquet palette="peach" />
      </svg>
      <svg x={W - 160} y={130} width="190" height="190" viewBox="0 0 400 400" overflow="visible">
        <Bouquet palette="mauve" />
      </svg>
      <svg x={-110} y={H - 200} width="260" height="260" viewBox="0 0 400 400" overflow="visible">
        <Bouquet palette="mauve" />
      </svg>
      <svg x={W - 150} y={H - 200} width="260" height="260" viewBox="0 0 400 400" overflow="visible">
        <Bouquet palette="blush" />
      </svg>
    </svg>
  )
}

export function Butterfly({ className = '', style, color = '#e6a4a2' }) {
  return (
    <svg className={`butterfly ${className}`} style={style} viewBox="-30 -24 60 48" aria-hidden="true">
      <g className="wing wing-l">
        <path d="M0 0 C -10 -22 -30 -22 -26 -6 C -24 2 -10 2 0 0Z" fill={color} opacity="0.9" />
        <path d="M0 0 C -8 6 -22 16 -16 20 C -10 22 -2 10 0 0Z" fill={color} opacity="0.75" />
        <circle cx="-18" cy="-10" r="2.5" fill="#fff" opacity="0.7" />
      </g>
      <g className="wing wing-r">
        <path d="M0 0 C 10 -22 30 -22 26 -6 C 24 2 10 2 0 0Z" fill={color} opacity="0.9" />
        <path d="M0 0 C 8 6 22 16 16 20 C 10 22 2 10 0 0Z" fill={color} opacity="0.75" />
        <circle cx="18" cy="-10" r="2.5" fill="#fff" opacity="0.7" />
      </g>
      <ellipse cx="0" cy="2" rx="1.6" ry="9" fill="#5b4a42" />
      <path d="M0 -6 q -4 -8 -8 -10 M0 -6 q 4 -8 8 -10" stroke="#5b4a42" strokeWidth="0.8" fill="none" />
    </svg>
  )
}

export function Rings({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 140 100" aria-hidden="true">
      <circle cx="54" cy="58" r="28" fill="none" stroke="url(#goldLine)" strokeWidth="4" />
      <circle cx="86" cy="58" r="28" fill="none" stroke="url(#goldLine)" strokeWidth="4" />
      <path d="M48 26 l6 -9 l6 9 l-6 6z" fill="#fff" stroke="#c9a467" strokeWidth="1.2" />
      <Blossom x={100} y={26} r={10} tone="blush" />
      <Leaf x={92} y={30} len={16} angle={160} />
      <Leaf x={108} y={30} len={14} angle={20} fill="leafB" />
    </svg>
  )
}

export function Divider({ className = '' }) {
  return (
    <svg className={`divider ${className}`} viewBox="0 0 260 40" aria-hidden="true">
      <path d="M0 20 H95 M165 20 H260" stroke="url(#goldLine)" strokeWidth="1.2" />
      <Leaf x={130} y={20} len={30} angle={200} />
      <Leaf x={130} y={20} len={30} angle={-20} fill="leafB" />
      <Leaf x={130} y={20} len={22} angle={160} fill="leafB" />
      <Leaf x={130} y={20} len={22} angle={20} />
      <Rose x={130} y={20} r={12} tone="blush" />
      <circle cx="90" cy="20" r="2.5" fill="#c9a467" />
      <circle cx="170" cy="20" r="2.5" fill="#c9a467" />
    </svg>
  )
}

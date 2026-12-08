// "Nikah Ceremony" card: an ivory Mughal arch with hanging lanterns,
// roses and a soft mosque skyline.
import { Bouquet } from './Flora'
import { Flourish } from './Ornaments'

// Cusped ogee arch in a 400 x 1000 box.
const ARCH =
  'M20 1000 V210 C20 180 34 160 52 150 C56 130 72 118 92 116 C100 100 116 92 134 92 ' +
  'C150 78 168 70 180 58 C190 48 197 38 200 24 C203 38 210 48 220 58 C232 70 250 78 266 92 ' +
  'C284 92 300 100 308 116 C328 118 344 130 348 150 C366 160 380 180 380 210 V1000 Z'

export function Lantern({ className = '' }) {
  return (
    <svg className={`lantern ${className}`} viewBox="0 0 60 260" aria-hidden="true">
      <path d="M30 0 V150" stroke="#d8b46a" strokeWidth="1.4" strokeDasharray="4 3" />
      <circle cx="30" cy="153" r="3.5" fill="none" stroke="#d8b46a" strokeWidth="1.4" />
      <path d="M17 172 Q30 150 43 172 Z" fill="url(#lanternGold)" />
      <circle cx="30" cy="157" r="2.4" fill="#e9c97f" />
      <rect x="12" y="172" width="36" height="5" rx="1.5" fill="url(#lanternGold)" />
      <path d="M14 177 H46 L41 228 H19 Z" fill="url(#lanternGlow)" />
      <g className="flame">
        <ellipse cx="30" cy="212" rx="3.2" ry="7" fill="#fff4c9" />
        <ellipse cx="30" cy="214" rx="1.6" ry="3.5" fill="#ffd36b" />
      </g>
      <g fill="none" stroke="#c99a45" strokeWidth="1.3">
        <path d="M14 177 L19 228 M30 177 V228 M46 177 L41 228" />
        <path d="M20 224 V196 Q24 186 26 184 Q28 186 30 190 Q32 186 34 184 Q36 186 40 196 V224" strokeWidth="0.9" />
      </g>
      <rect x="17" y="228" width="26" height="5" rx="1.5" fill="url(#lanternGold)" />
      <path d="M20 233 Q30 250 40 233 Z" fill="url(#lanternGold)" />
      <path d="M30 247 V256" stroke="#c99a45" strokeWidth="1.4" />
      <circle cx="30" cy="257.5" r="2.4" fill="#e9c97f" />
    </svg>
  )
}

function Skyline() {
  const minaret = (x, h) => (
    <g>
      <rect x={x - 5} y={1000 - h} width="10" height={h} />
      <rect x={x - 8} y={1000 - h + 40} width="16" height="4" />
      <rect x={x - 8} y={1000 - h + 110} width="16" height="4" />
      <path d={`M${x - 6} ${1000 - h} Q${x} ${1000 - h - 22} ${x + 6} ${1000 - h} Z`} />
      <path d={`M${x} ${1000 - h - 20} V${1000 - h - 32}`} stroke="#e8d6b2" strokeWidth="1.2" />
    </g>
  )
  return (
    <g className="skyline" fill="url(#mosqueFill)">
      {minaret(70, 300)}
      {minaret(330, 300)}
      {minaret(122, 220)}
      {minaret(278, 220)}
      <rect x="135" y="860" width="130" height="140" />
      <path d="M140 862 C140 800 168 778 200 772 C232 778 260 800 260 862 Z" />
      <path d="M200 772 V748" stroke="#e8d6b2" strokeWidth="1.6" />
      <circle cx="200" cy="744" r="3" />
      <path d="M128 900 C128 872 140 862 152 858 C164 862 176 872 176 900 Z" />
      <path d="M224 900 C224 872 236 862 248 858 C260 862 272 872 272 900 Z" />
      <rect x="100" y="900" width="200" height="100" />
    </g>
  )
}


export default function NikahArch({ wedding }) {
  return (
    <div className="arch-card">
      <svg className="arch-bg" viewBox="0 0 400 1000" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <clipPath id="archClip">
            <path d={ARCH} />
          </clipPath>
        </defs>
        <path d={ARCH} fill="none" stroke="#c98a94" strokeWidth="20" opacity="0.25" />
        <path d={ARCH} fill="none" stroke="url(#lanternGold)" strokeWidth="12" />
        <path d={ARCH} fill="url(#archIvory)" />
        <g clipPath="url(#archClip)">
          <rect x="0" y="600" width="400" height="400" fill="url(#archMist)" />
          <Skyline />
          {Array.from({ length: 22 }, (_, i) => (
            <circle
              key={i}
              className="spark"
              style={{ animationDelay: `${(i % 7) * 0.45}s` }}
              cx={30 + ((i * 53) % 340)}
              cy={720 + ((i * 37) % 250)}
              r={1 + (i % 3) * 0.6}
              fill="#e9c97f"
            />
          ))}
        </g>
        <path d={ARCH} fill="none" stroke="#c9a467" strokeWidth="1.2" transform="translate(200 1000) scale(0.94 0.97) translate(-200 -1000)" />
      </svg>

      <Lantern className="l" />
      <Lantern className="r" />
      <Bouquet className="arch-rose tl sway" palette="wine" />
      <Bouquet className="arch-rose tr sway delay" palette="wine" />
      <Bouquet className="arch-rose bl sway delay" palette="wine" />
      <Bouquet className="arch-rose br sway" palette="wine" />

      <div className="arch-text">
        <p className="ar-bismillah" lang="ar" dir="rtl">
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </p>
        <p className="ar-caps">
          In the name of Allah,
          <br />
          the Most Merciful,
          <br />
          the Most Compassionate
        </p>
        <Flourish className="ar-flourish" />
        <p className="ar-italic">
          With the blessings of Allah,
          <br />
          we cordially invite you to the
        </p>
        <h2 className="ar-nikah">Nikah</h2>
        <p className="ar-ceremony">Ceremony</p>
        <Flourish className="ar-flourish" />
        <div className="ar-names">
          <span className="ar-name">{wedding.groom}</span>
          {wedding.groomParents && <span className="ar-parent">S/O {wedding.groomParents}</span>}
          <span className="ar-amp">&amp;</span>
          <span className="ar-name">{wedding.bride}</span>
          {wedding.brideParents && <span className="ar-parent">D/O {wedding.brideParents}</span>}
        </div>
        <div className="ar-info">
          <div>
            <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
            <span>Sunday<br />17 Jan 2027</span>
          </div>
          <div>
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
            <span>{wedding.timeLabel}</span>
          </div>
          <div>
            <svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>
            <span>{wedding.venue}<br />Manjeri</span>
          </div>
        </div>
        <p className="ar-caps small">Looking forward to your presence and prayers</p>
      </div>
    </div>
  )
}

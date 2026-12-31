import { useId } from 'react'

/** Original illustrations for the project cards. These are conceptual artwork, not screenshots. */
export default function ProjectArtwork({ id, index }: { id: string; index: number }) {
  const uid = useId().replace(/:/g, '')
  const grid = uid + 'grid'
  const glow = uid + 'glow'
  const tone = index % 2 === 0 ? 'rgb(var(--c-brand))' : 'rgb(var(--c-accent))'
  const isVision = id === 'mobile-logo-detection'
  const isStock = id === 'stock-price-prediction'
  const isAudio = id === 'music-recognition-humming'
  return (
    <div className={'project-art art-' + index} aria-hidden="true" style={{ '--art-tone': tone } as React.CSSProperties}>
      <svg viewBox="0 0 560 310" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={grid} width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M22 0H0V22" fill="none" stroke={tone} strokeOpacity=".13" strokeWidth="1" />
          </pattern>
          <radialGradient id={glow}><stop stopColor={tone} stopOpacity=".24" /><stop offset="1" stopColor={tone} stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="560" height="310" fill="rgb(var(--c-bg))" />
        <rect width="560" height="310" fill={'url(#' + grid + ')'} />
        <ellipse cx="280" cy="155" rx="240" ry="150" fill={'url(#' + glow + ')'} />
        {isVision ? <g>
          <g transform="translate(215 37) rotate(-12 65 115)">
            <rect x="0" y="0" width="130" height="230" rx="23" fill="rgb(var(--c-surface))" stroke={tone} strokeWidth="2" />
            <rect x="8" y="9" width="114" height="212" rx="17" fill="rgb(var(--c-panel))" stroke={tone} strokeOpacity=".5" />
            <path d="M48 17h34" stroke={tone} strokeWidth="4" strokeLinecap="round" />
            <path d="M43 135l22-48 23 48H43zm12-19h22" fill="none" stroke={tone} strokeWidth="4" strokeLinejoin="round" />
            <path d="M20 71h22m-22 0v20m90-20H88m22 0v20M20 160h22m-22 0v-20m90 20H88m22 0v-20" stroke={tone} strokeWidth="2.5" fill="none" />
          </g>
          <path d="M145 94h52m-52 0v42m270 82h-52m52 0v-42" stroke={tone} strokeOpacity=".7" fill="none" />
          <circle cx="145" cy="94" r="4" fill={tone} /><circle cx="415" cy="218" r="4" fill={tone} />
          <path d="M80 155H475" stroke={tone} strokeOpacity=".35" strokeDasharray="4 7" />
        </g> : isStock ? <g>
          {Array.from({ length: 18 }, (_, i) => {
            const x = 65 + i * 25
            const y = 222 - i * 7 + Math.sin(i * 1.7) * 17
            return <g key={i} stroke={tone} strokeWidth="1.5"><path d={'M' + x + ' ' + (y - 20) + 'v44'} />
              <rect x={x - 5} y={y - 10} width="10" height={18 + (i % 3) * 3} fill={i % 3 ? tone : '#142443'} /></g>
          })}
        </g> : isAudio ? <g>
          {Array.from({ length: 90 }, (_, i) => {
            const x = 43 + i * 5.3
            const amplitude = 8 + Math.abs(Math.sin(i * .19) * Math.cos(i * .06)) * 94
            return <line key={i} x1={x} x2={x} y1={155 - amplitude} y2={155 + amplitude} stroke={tone} strokeWidth="2" strokeLinecap="round" opacity={.45 + (i % 5) * .12} />
          })}
        </g> : <g stroke={tone} fill="#11243d" strokeWidth="2">
          <path d="M124 155h72l42-53h80l42 53h76M196 155l42 53h80l42-53" fill="none" strokeDasharray="5 5" />
          {[124, 238, 318, 436].map((x, i) => <g key={x} transform={'translate(' + x + ' ' + (i === 1 ? 102 : i === 2 ? 208 : 155) + ')'}>
            <rect x="-15" y="-15" width="30" height="30" rx="6" /><circle r="4" fill={tone} /></g>)}
        </g>}
        <path d="M20 40V20h20m480 0h20v20M20 270v20h20m480 0h20v-20" stroke={tone} strokeOpacity=".55" fill="none" />
      </svg>
      <span className="art-label">Visual study / {String(index + 1).padStart(2, '0')}</span>
    </div>
  )
}

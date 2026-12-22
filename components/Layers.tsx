import s from './Layers.module.css'

/**
 * Proper's own drawing of a sign-in, taken apart into the screen, the code
 * behind it and the data underneath. The three plates start stacked and come
 * apart as the world opens (`--open`, set by components/Dial.tsx).
 */

const INK = '#0b0b0b'
const PAPER = '#ffffff'

const PLATES = [
  { y: 348, lift: s.data, number: 3 },
  { y: 227, lift: s.server, number: 2 },
  { y: 106, lift: s.screen, number: 1 },
]

function Drawn({ number }: { number: number }) {
  if (number === 1)
    return (
      <>
        <path d="M12 14H164V162H12Z" fill="url(#proper-dots)" />
        <rect x="20" y="23" width="136" height="131" />
        <path d="M20 43H156M29 33h5m5 0h5m5 0h5" strokeWidth="4" />
        <circle cx="88" cy="63" r="9" fill={INK} />
        <path d="M72 83q16-22 32 0Z" fill={INK} />
        <path d="M46 94h84v14H46Zm0 21h84v14H46Z" />
        <path d="M55 101h41m-41 21h30" strokeDasharray="3 3" strokeWidth="4" />
        <rect x="70" y="135" width="36" height="10" fill={INK} />
      </>
    )
  if (number === 2)
    return (
      <>
        {[24, 46, 68, 90, 112, 134].map((n) => (
          <path key={n} d={`M${n} 9v36M${n} 131v36M9 ${n}h36M131 ${n}h36`} strokeWidth="4" />
        ))}
        <rect x="35" y="35" width="106" height="106" fill="url(#proper-dots)" />
        <rect x="44" y="44" width="88" height="88" fill={INK} />
        <path d="m72 70-16 18 16 18m31-36 16 18-16 18M95 63 81 114" stroke={PAPER} strokeWidth="6" fill="none" />
      </>
    )
  return (
    <>
      <rect x="14" y="16" width="148" height="144" fill="url(#proper-stripes)" />
      {[28, 70, 112].map((y) => (
        <g key={y}>
          <rect x="22" y={y} width="132" height="33" />
          <path d={`M33 ${y + 16}h64`} strokeWidth="15" strokeDasharray="3 4" />
          <circle cx="138" cy={y + 16} r="5" fill={INK} />
        </g>
      ))}
    </>
  )
}

export default function Layers({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="40 10 464 464"
      role="img"
      aria-label="A sign-in page taken apart into three layers: the screen, the code and the data."
      fill={PAPER}
      stroke={INK}
      strokeWidth="2.4"
      strokeLinejoin="round"
    >
      <defs>
        <pattern id="proper-dots" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" stroke="none" />
          <rect width="2" height="2" stroke="none" fill={INK} />
        </pattern>
        <pattern id="proper-stripes" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M-1 1L1 -1M0 6L6 0M5 7L7 5" strokeWidth="1.4" />
        </pattern>
      </defs>
      <path d="M48 356l176 88 176-88 23 13-178 90-178-90Z" fill="url(#proper-dots)" stroke="none" />
      <path d="M48 104V356M400 104V356" strokeDasharray="4 6" fill="none" strokeWidth="1.5" />
      {PLATES.map(({ y, lift, number }) => (
        <g key={number} className={lift}>
          <g transform={`translate(224 ${y})`}>
            <path d="M-176 0v15L0 103l176-88V0" fill="url(#proper-dots)" />
            <path d="M0 88v15l176-88V0Z" fill={INK} />
            <path d="M-176 0 0-88 176 0 0 88Z" />
            <g transform="matrix(1 .5 -1 .5 0 -88)">
              <Drawn number={number} />
            </g>
            <path d="M-142 25l24 12m7 4 9 4" stroke={PAPER} strokeWidth="4" />
            <path d="M176 0h37l13-13h38" fill="none" strokeDasharray={number === 1 ? undefined : '3 4'} />
            <rect x="234" y="-28" width="42" height="30" fill={number === 1 ? INK : PAPER} />
            <text
              x="255"
              y="-7"
              textAnchor="middle"
              className={s.number}
              stroke="none"
              fill={number === 1 ? PAPER : INK}
            >
              {`0${number}`}
            </text>
          </g>
        </g>
      ))}
    </svg>
  )
}

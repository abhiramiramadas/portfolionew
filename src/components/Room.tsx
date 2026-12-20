'use client'

import { useEffect, useRef, useState } from 'react'

// A cozy night room in Trivandrum. Click the computer and the view zooms into the
// monitor, where the XP desktop boots. Everything here is drawn in SVG, no photos.

const CAT = [
  '..o.....o.',
  '.ooo...ooo',
  '.oooooooo.',
  '.oWkooWko.',
  '.oooppooo.',
  '..oooooo..',
  '.oooooooo.',
  'oooooooooo',
  'oooooooooo',
  '.oo.oo.oo.',
]
const CAT_COLORS: Record<string, string> = { o: '#e8954a', W: '#fff7e8', k: '#1b1310', p: '#f4a7b4' }

const BULBS = Array.from({ length: 26 }, (_, i) => {
  const x = 60 + i * 41
  const y = 300 + Math.sin(i * 0.9) * 22 + (i % 2) * 6
  return { x, y, d: (i * 0.37) % 2.4 }
})

const BOOKS = [
  ['#7a3b2e', 18, 118], ['#c9a35b', 14, 104], ['#2f4f6b', 22, 124], ['#5b6b3a', 16, 110], ['#8c4a6b', 20, 120],
  ['#d6c7a1', 12, 96], ['#3b2f5b', 24, 126], ['#a85a32', 15, 108], ['#2e5b52', 19, 116], ['#c07a8a', 13, 100],
] as const

export function Room({ onEnter, onSkip }: { onEnter: () => void; onSkip: () => void }) {
  const wrap = useRef<HTMLDivElement>(null)
  const screen = useRef<SVGRectElement>(null)
  const [zoom, setZoom] = useState<{ s: number; ox: number; oy: number } | null>(null)
  const [hover, setHover] = useState(false)

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Enter') powerOn() }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function powerOn() {
    const r = screen.current?.getBoundingClientRect()
    if (!r) return onEnter()
    const s = Math.min(window.innerWidth / r.width, window.innerHeight / r.height) * 1.04
    setZoom({ s, ox: r.left + r.width / 2, oy: r.top + r.height / 2 })
    setTimeout(onEnter, 1150)
  }

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#120b08] select-none">
      <div
        ref={wrap}
        className="absolute inset-0"
        style={{
          transformOrigin: zoom ? `${zoom.ox}px ${zoom.oy}px` : '50% 50%',
          transform: zoom ? `scale(${zoom.s})` : 'scale(1)',
          transition: 'transform 1.1s cubic-bezier(.6,.05,.3,1)',
        }}
      >
        <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className="w-full h-full block" role="img" aria-label="Abhi's room at night: a desk with an old computer, a lamp, fairy lights and a window onto coconut palms">
          <defs>
            <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2418" /><stop offset="1" stopColor="#1f130d" /></linearGradient>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1634" /><stop offset=".55" stopColor="#2d2550" /><stop offset=".85" stopColor="#8a4a6a" /><stop offset="1" stopColor="#d9826a" /></linearGradient>
            <linearGradient id="desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a4a2c" /><stop offset="1" stopColor="#4a2b19" /></linearGradient>
            <linearGradient id="beige" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6dcc3" /><stop offset="1" stopColor="#c4b796" /></linearGradient>
            <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd99a" stopOpacity=".45" /><stop offset="1" stopColor="#ffd99a" stopOpacity="0" /></linearGradient>
            <radialGradient id="lampGlow" cx="0.33" cy="0.55" r="0.45"><stop offset="0" stopColor="#ffbf73" stopOpacity=".42" /><stop offset="1" stopColor="#ffbf73" stopOpacity="0" /></radialGradient>
            <radialGradient id="pcGlow" cx="0.5" cy="0.47" r="0.25"><stop offset="0" stopColor="#7fb2ff" stopOpacity=".35" /><stop offset="1" stopColor="#7fb2ff" stopOpacity="0" /></radialGradient>
            <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.75"><stop offset=".55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".72" /></radialGradient>
            <radialGradient id="moonGlow"><stop offset="0" stopColor="#fff4cf" stopOpacity=".6" /><stop offset="1" stopColor="#fff4cf" stopOpacity="0" /></radialGradient>
            <filter id="soft"><feGaussianBlur stdDeviation="2" /></filter>
            <clipPath id="screenClip"><rect x="668" y="384" width="264" height="184" rx="10" /></clipPath>
            <pattern id="cork" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#9a6a40" /><circle cx="2" cy="3" r="1" fill="#7d5230" /><circle cx="6" cy="6" r=".8" fill="#b07c4c" /></pattern>
          </defs>

          {/* wall + light */}
          <rect width="1600" height="1000" fill="url(#wall)" />
          <rect width="1600" height="1000" fill="url(#lampGlow)" />

          {/* window onto a Kerala night */}
          <g>
            <rect x="1110" y="110" width="420" height="460" fill="#2a1a12" />
            <rect x="1126" y="126" width="388" height="428" fill="url(#sky)" />
            {Array.from({ length: 40 }, (_, i) => (
              <circle key={i} cx={1130 + ((i * 97) % 380)} cy={135 + ((i * 53) % 250)} r={i % 5 === 0 ? 1.6 : 0.9} fill="#fff" opacity={0.5 + (i % 3) * 0.2} className="twinkle" style={{ animationDelay: `${(i % 7) * 0.4}s` }} />
            ))}
            <circle cx="1440" cy="205" r="70" fill="url(#moonGlow)" />
            <circle cx="1440" cy="205" r="26" fill="#fff1c7" />
            <circle cx="1450" cy="198" r="22" fill="#2d2550" opacity=".22" />
            {/* coconut palms */}
            <g fill="#0b0a14">
              <path d="M1210 554 C1218 470 1236 400 1268 340 L1276 344 C1246 404 1230 474 1224 554 Z" />
              <path d="M1270 342 c-40 -14 -82 -6 -112 22 c34 -16 70 -18 106 -14 Z M1270 342 c10 -38 44 -64 86 -70 c-34 18 -58 42 -76 74 Z M1270 342 c34 -20 78 -14 108 12 c-38 -10 -72 -6 -102 6 Z M1270 342 c-24 -32 -66 -44 -102 -36 c38 4 70 20 94 44 Z M1270 342 c-6 34 -30 64 -66 80 c26 -24 44 -52 56 -84 Z" />
              <path d="M1410 554 C1404 494 1392 448 1370 410 L1377 406 C1400 446 1414 492 1422 554 Z" />
              <path d="M1372 408 c-34 -8 -68 2 -92 26 c30 -14 60 -16 90 -12 Z M1372 408 c8 -30 36 -50 70 -54 c-28 14 -48 34 -62 60 Z M1372 408 c28 -14 62 -8 86 12 c-30 -8 -56 -4 -80 6 Z" />
              <rect x="1126" y="530" width="388" height="24" />
            </g>
            <rect x="1316" y="126" width="10" height="428" fill="#2a1a12" />
            <rect x="1126" y="330" width="388" height="10" fill="#2a1a12" />
            <rect x="1096" y="560" width="448" height="20" fill="#3d281b" />
            {/* curtains */}
            <path d="M1080 90 C1100 250 1072 420 1100 600 L1060 600 C1040 420 1066 250 1050 90 Z" fill="#7a3f2a" opacity=".92" />
            <path d="M1540 90 C1520 260 1548 430 1530 600 L1570 600 C1590 430 1562 260 1578 90 Z" fill="#7a3f2a" opacity=".92" />
            {/* plant on the sill */}
            <path d="M1460 560 l8 -28 h36 l8 28 Z" fill="#b5653c" />
            <g stroke="#3f7a3a" strokeWidth="5" fill="none" strokeLinecap="round"><path d="M1486 532 q-20 -40 -44 -46" /><path d="M1486 532 q6 -48 30 -62" /><path d="M1486 532 q-4 -36 -6 -60" /></g>
          </g>

          {/* corkboard with my things pinned up */}
          <g>
            <rect x="110" y="100" width="420" height="230" rx="6" fill="#5a3a22" />
            <rect x="122" y="112" width="396" height="206" fill="url(#cork)" />
            <g transform="rotate(-4 190 200)"><rect x="140" y="130" width="110" height="128" fill="#f7f2e6" /><rect x="150" y="140" width="90" height="84" fill="#123a4a" /><ellipse cx="190" cy="185" rx="22" ry="9" fill="#f08a3c" /><ellipse cx="212" cy="196" rx="14" ry="6" fill="#f7f2e6" /><text x="195" y="248" fontSize="13" textAnchor="middle" fill="#333" fontFamily="cursive">koi ♡</text></g>
            <g transform="rotate(3 330 190)"><rect x="275" y="128" width="120" height="96" fill="#f3efe4" /><text x="335" y="148" fontSize="12" textAnchor="middle" fill="#111" fontFamily="Georgia, serif" fontWeight="700">THE MARGINS</text><rect x="285" y="156" width="100" height="2" fill="#111" /><rect x="285" y="164" width="60" height="44" fill="#999" /><rect x="350" y="166" width="35" height="3" fill="#888" /><rect x="350" y="174" width="35" height="3" fill="#888" /><rect x="350" y="182" width="30" height="3" fill="#888" /><rect x="350" y="190" width="35" height="3" fill="#888" /></g>
            <g transform="rotate(-6 455 170)"><rect x="410" y="128" width="92" height="88" fill="#ffe27a" /><text x="456" y="160" fontSize="15" textAnchor="middle" fill="#5a3a00" fontFamily="cursive">kadala</text><text x="456" y="182" fontSize="12" textAnchor="middle" fill="#5a3a00" fontFamily="cursive">+ puttu ✓</text></g>
            <g transform="rotate(5 330 280)"><rect x="268" y="246" width="128" height="58" fill="#0d0d0d" /><text x="332" y="272" fontSize="12" textAnchor="middle" fill="#ececec" fontFamily="monospace">VIEW SOURCE</text><text x="332" y="291" fontSize="10" textAnchor="middle" fill="#ff4a3d" fontFamily="monospace">{'</>'}</text></g>
            <g transform="rotate(-3 460 270)"><rect x="418" y="236" width="88" height="66" fill="#f8c9d4" /><text x="462" y="264" fontSize="12" textAnchor="middle" fill="#6b2235" fontFamily="cursive">EY · SAP</text><text x="462" y="284" fontSize="11" textAnchor="middle" fill="#6b2235" fontFamily="cursive">mon–fri</text></g>
            {[[195, 132], [335, 130], [456, 132], [332, 248], [462, 238]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill="#d23b3b" />)}
          </g>

          {/* poster */}
          <g transform="rotate(2 660 200)">
            <rect x="580" y="110" width="170" height="220" fill="#151515" />
            <text x="665" y="160" fontSize="22" textAnchor="middle" fill="#ececec" fontFamily="Georgia, serif" fontStyle="italic">write it</text>
            <text x="665" y="188" fontSize="22" textAnchor="middle" fill="#ececec" fontFamily="Georgia, serif" fontStyle="italic">down.</text>
            {Array.from({ length: 60 }, (_, i) => <rect key={i} x={598 + (i % 12) * 11} y={220 + Math.floor(i / 12) * 11} width="5" height="5" fill="#ececec" opacity={(i * 37) % 10 > (i % 12) * 0.8 ? 0.85 : 0.1} />)}
          </g>

          {/* bookshelf */}
          <g>
            <rect x="40" y="410" width="300" height="14" fill="#3d2618" />
            {(() => { let x = 54; return BOOKS.map(([c, w, h], i) => { const el = <rect key={i} x={x} y={410 - h} width={w} height={h} fill={c} rx="1.5" />; x += w + 3; return el }) })()}
            <g transform="rotate(14 300 360)"><rect x="286" y="300" width="18" height="110" fill="#d9b25a" rx="1.5" /></g>
          </g>

          {/* fairy lights */}
          <path d={`M40 300 ${BULBS.map((b) => `L${b.x} ${b.y - 6}`).join(' ')} L1100 320`} stroke="#3a2a1a" strokeWidth="2" fill="none" />
          {BULBS.map((b, i) => (
            <g key={i}>
              <circle cx={b.x} cy={b.y} r="11" fill="#ffd27a" opacity=".22" filter="url(#soft)" className="twinkle" style={{ animationDelay: `${b.d}s` }} />
              <circle cx={b.x} cy={b.y} r="3.4" fill="#fff0c2" className="twinkle" style={{ animationDelay: `${b.d}s` }} />
            </g>
          ))}

          {/* desk */}
          <rect x="0" y="652" width="1600" height="40" fill="url(#desk)" />
          <rect x="0" y="692" width="1600" height="308" fill="#2a170e" />
          <rect x="120" y="730" width="360" height="110" rx="4" fill="#24140c" stroke="#3a2214" />
          <rect x="1120" y="730" width="360" height="110" rx="4" fill="#24140c" stroke="#3a2214" />
          <rect x="280" y="780" width="40" height="6" rx="3" fill="#6b4a2c" /><rect x="1280" y="780" width="40" height="6" rx="3" fill="#6b4a2c" />

          {/* lamp */}
          <polygon points="420,500 520,500 640,652 300,652" fill="url(#cone)" />
          <ellipse cx="470" cy="648" rx="46" ry="9" fill="#2b4d3b" />
          <path d="M470 646 L470 600 L432 540" stroke="#1f3a2c" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M392 512 Q432 462 500 486 L486 520 Q440 506 406 530 Z" fill="#2f6b4f" />
          <ellipse cx="452" cy="520" rx="44" ry="8" fill="#ffe2a8" opacity=".9" />

          {/* books on the desk + rubik's cube */}
          <rect x="250" y="626" width="150" height="16" fill="#8c4a6b" rx="2" /><rect x="262" y="610" width="130" height="16" fill="#2f4f6b" rx="2" /><rect x="256" y="596" width="120" height="14" fill="#c9a35b" rx="2" />
          <g transform="translate(588 616)">{[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={c * 11} y={r * 11} width="10" height="10" fill={['#e23b3b', '#f2c12e', '#2f8fde', '#3fae6a', '#f08a3c', '#fff'][(r * 3 + c * 2) % 6]} />))}</g>

          {/* computer */}
          <rect x="560" y="600" width="480" height="80" fill="url(#pcGlow)" opacity="0" />
          <rect x="400" y="300" width="800" height="420" fill="url(#pcGlow)" />
          <g style={{ cursor: 'pointer' }} onClick={powerOn} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
            <polygon points="740,612 860,612 880,650 720,650" fill="#b8ab8a" />
            <rect x="636" y="352" width="328" height="262" rx="18" fill="url(#beige)" stroke="#a89a78" />
            <rect x="660" y="376" width="280" height="200" rx="14" fill="#8f856c" />
            <rect ref={screen} x="668" y="384" width="264" height="184" rx="10" fill="#1d3f7a" />
            <g clipPath="url(#screenClip)">
              <image href="/bliss.jpg" x="668" y="384" width="264" height="184" preserveAspectRatio="xMidYMid slice" opacity=".95" />
              {[0, 1, 2, 3].map((i) => <rect key={i} x="680" y={396 + i * 30} width="16" height="16" rx="2" fill="#fff" opacity=".85" />)}
              <rect x="720" y="420" width="140" height="96" fill="#ece9d8" stroke="#0a246a" strokeWidth="2" />
              <rect x="720" y="420" width="140" height="14" fill="#2459d6" />
              <rect x="668" y="556" width="264" height="12" fill="#245edb" />
              <rect x="668" y="556" width="40" height="12" fill="#3c9a3c" />
              {Array.from({ length: 30 }, (_, i) => <rect key={i} x="668" y={384 + i * 6.2} width="264" height="1.2" fill="#000" opacity=".12" />)}
              <rect x="668" y="384" width="264" height="184" fill={hover ? '#ffffff' : '#000'} opacity={hover ? 0.08 : 0} style={{ transition: 'opacity .3s' }} />
            </g>
            <text x="800" y="598" textAnchor="middle" fontSize="11" fill="#7d7058" fontFamily="monospace" letterSpacing="2">abhi</text>
            <circle cx="930" cy="595" r="4" fill="#5cff7a" className="twinkle" style={{ animationDuration: '3s' }} />
            {/* sticky note on the bezel */}
            <g transform="rotate(8 948 380)"><rect x="922" y="350" width="56" height="52" fill="#ffe27a" /><text x="950" y="380" fontSize="13" textAnchor="middle" fill="#5a3a00" fontFamily="cursive">hi ♡</text></g>
            {/* tower */}
            <rect x="986" y="440" width="104" height="212" rx="8" fill="url(#beige)" stroke="#a89a78" />
            <rect x="1002" y="466" width="72" height="8" rx="2" fill="#9f9273" /><rect x="1002" y="486" width="72" height="8" rx="2" fill="#9f9273" />
            {Array.from({ length: 6 }, (_, i) => <rect key={i} x="1006" y={560 + i * 10} width="64" height="3" fill="#a89a78" />)}
            <circle cx="1070" cy="530" r="4" fill="#5cff7a" />
            {/* keyboard + mouse */}
            <polygon points="630,664 970,664 990,694 610,694" fill="url(#beige)" stroke="#a89a78" />
            {Array.from({ length: 3 }, (_, r) => Array.from({ length: 16 }, (_, c) => <rect key={`${r}-${c}`} x={628 + c * 21 + r * 3} y={668 + r * 8} width="17" height="6" rx="1" fill="#d6cbb0" stroke="#b1a483" strokeWidth=".6" />))}
            <ellipse cx="1030" cy="680" rx="18" ry="11" fill="url(#beige)" stroke="#a89a78" />
          </g>

          {/* chai */}
          <g>
            <rect x="1130" y="612" width="44" height="40" rx="6" fill="#f3e9d6" />
            <path d="M1174 620 q16 2 14 14 q-2 12 -14 12" stroke="#f3e9d6" strokeWidth="5" fill="none" />
            <text x="1152" y="638" textAnchor="middle" fontSize="11" fill="#8a5a36" fontFamily="cursive">chai</text>
            {[0, 1, 2].map((i) => <path key={i} d={`M${1142 + i * 10} 604 q-8 -14 0 -26 q8 -12 0 -24`} stroke="#fff" strokeWidth="2" fill="none" opacity=".35" className="steam" style={{ animationDelay: `${i * 0.7}s` }} />)}
          </g>

          {/* plant */}
          <path d="M1210 652 l6 -36 h48 l6 36 Z" fill="#c4724a" />
          <g fill="#4f8a3c"><path d="M1240 616 c-30 -20 -40 -60 -30 -90 c14 30 26 58 30 90 Z" /><path d="M1240 616 c20 -30 50 -40 76 -34 c-26 10 -52 22 -76 34 Z" /><path d="M1240 616 c-8 -40 6 -76 30 -96 c-10 32 -18 64 -30 96 Z" /><path d="M1240 616 c-26 -8 -50 -30 -56 -56 c20 18 40 36 56 56 Z" /></g>

          {/* a little pixel cat */}
          <g transform="translate(1330 572)">
            {CAT.flatMap((row, y) => row.split('').map((ch, x) => ch === '.' ? null : <rect key={`${x}-${y}`} x={x * 8} y={y * 8} width="8" height="8" fill={CAT_COLORS[ch]} />))}
            <path d="M80 64 q24 -6 20 -30" stroke="#e8954a" strokeWidth="8" fill="none" strokeLinecap="square" className="tail" />
          </g>

          {/* chair back */}
          <path d="M620 1000 C626 900 660 860 800 856 C940 860 974 900 980 1000 Z" fill="#140c08" />
          <rect width="1600" height="1000" fill="url(#vignette)" pointerEvents="none" />
        </svg>
      </div>

      {/* words over the scene */}
      <div className={`absolute inset-x-0 bottom-[11vh] text-center pointer-events-none transition-opacity duration-500 ${zoom ? 'opacity-0' : 'opacity-100'}`}>
        <p className="room-hint text-[#f6e6cc] text-[15px] tracking-wide" style={{ textShadow: '0 1px 6px #000' }}>
          Click the computer to power on
        </p>
      </div>
      <a
        href="https://abhiramiramadas.github.io/view-source/projects/"
        target="_blank"
        rel="noopener"
        className={`absolute left-5 bottom-5 bg-[#f6efdf] text-[#2a1a10] text-[13px] font-semibold px-4 py-2.5 rounded shadow-lg hover:bg-white transition ${zoom ? 'opacity-0' : ''}`}
      >
        <span className="hidden sm:inline">In a hurry? See all my work on one page ↗</span>
        <span className="sm:hidden">All my work ↗</span>
      </a>
      <button
        onClick={onSkip}
        className={`absolute right-5 bottom-5 border border-[#f6e6cc66] text-[#f6e6cc] text-[13px] px-3.5 py-2 rounded hover:bg-[#ffffff14] transition ${zoom ? 'opacity-0' : ''}`}
      >
        Skip<span className="hidden sm:inline"> to portfolio</span> ›
      </button>
    </div>
  )
}

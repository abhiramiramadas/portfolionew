'use client'

import { useEffect, useRef, useState } from 'react'

// A cozy night room in Trivandrum, drawn in SVG (no photos). Three layers move a
// little with the mouse (parallax) so it feels deep. Click the computer and the
// view zooms into the monitor, where the XP desktop boots.

const CAT = [
  '..o.....o.',
  '.ooo...ooo',
  '.oooooooo.',
  '.oWkooWko.',
  '.oooppooo.',
  '..oooooo..',
  '.oooooooo.',
  'oooooooooo',
  'oDooDooooo',
  '.oo.oo.oo.',
]
const CAT_COLORS: Record<string, string> = { o: '#e8954a', D: '#c9733a', W: '#fff7e8', k: '#1b1310', p: '#f4a7b4' }

const BULBS = Array.from({ length: 24 }, (_, i) => {
  const x = 70 + i * 44
  const sag = Math.sin((i % 8) / 8 * Math.PI) * 26
  return { x, y: 276 + sag, d: (i * 0.53) % 2.6, c: ['#ffe2a0', '#ffd0a0', '#fff1c8'][i % 3] }
})

const BOOKS = [
  ['#7a3b2e', 18, 112], ['#c9a35b', 14, 98], ['#2f4f6b', 22, 120], ['#5b6b3a', 16, 106], ['#8c4a6b', 20, 116],
  ['#d6c7a1', 12, 92], ['#3b2f5b', 24, 122], ['#a85a32', 15, 104], ['#2e5b52', 19, 112],
] as const

const DUST = Array.from({ length: 22 }, (_, i) => ({
  x: 360 + ((i * 53) % 240), y: 520 + ((i * 37) % 120), r: 1 + (i % 3) * 0.6, d: (i * 0.7) % 6, dur: 6 + (i % 5),
}))

export function Room({ onEnter, onSkip }: { onEnter: () => void; onSkip: () => void }) {
  const screen = useRef<SVGRectElement>(null)
  const [zoom, setZoom] = useState<{ s: number; ox: number; oy: number } | null>(null)
  const [hover, setHover] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const raf = useRef(0)

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Enter') powerOn() }
    const m = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      cancelAnimationFrame(raf.current)
      raf.current = requestAnimationFrame(() => { const el = root.current; if (!el) return; el.style.setProperty('--px', String(e.clientX / window.innerWidth - 0.5)); el.style.setProperty('--py', String(e.clientY / window.innerHeight - 0.5)) })
    }
    window.addEventListener('keydown', k)
    window.addEventListener('pointermove', m)
    return () => { window.removeEventListener('keydown', k); window.removeEventListener('pointermove', m) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function powerOn() {
    const r = screen.current?.getBoundingClientRect()
    if (!r) return onEnter()
    const s = Math.min(window.innerWidth / r.width, window.innerHeight / r.height) * 1.04
    setZoom({ s, ox: r.left + r.width / 2, oy: r.top + r.height / 2 })
    setTimeout(onEnter, 1150)
  }

  // how far each layer drifts with the mouse (back moves least)
  const L = (depth: number) => ({ transform: `translate(calc(var(--px, 0) * ${-depth}px), calc(var(--py, 0) * ${-depth * 0.6}px))`, transition: 'transform .6s cubic-bezier(.2,.7,.2,1)' })

  return (
    <div ref={root} className="fixed inset-0 overflow-hidden bg-[#120b08] select-none">
      <div
        className="absolute inset-0"
        style={{
          transformOrigin: zoom ? `${zoom.ox}px ${zoom.oy}px` : '50% 50%',
          transform: zoom ? `scale(${zoom.s})` : 'scale(1.02)',
          transition: 'transform 1.1s cubic-bezier(.6,.05,.3,1)',
        }}
      >
        <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className="w-full h-full block" role="img" aria-label="Abhi's room at night: a desk with an old computer, a lamp, fairy lights and a window onto coconut palms">
          <defs>
            <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b2619" /><stop offset=".6" stopColor="#2c1c13" /><stop offset="1" stopColor="#1d120c" /></linearGradient>
            <pattern id="paper" width="36" height="36" patternUnits="userSpaceOnUse"><rect width="36" height="36" fill="none" /><rect x="0" width="2" height="36" fill="#000" opacity=".07" /><rect x="18" width="1" height="36" fill="#fff" opacity=".025" /><circle cx="9" cy="18" r="1.4" fill="#e9c48a" opacity=".06" /><circle cx="27" cy="0" r="1.4" fill="#e9c48a" opacity=".06" /><circle cx="27" cy="36" r="1.4" fill="#e9c48a" opacity=".06" /></pattern>
            <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .22 0" /></filter>
            <filter id="woodgrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".004 .09" numOctaves="3" seed="9" /><feColorMatrix values="0 0 0 0 .16  0 0 0 0 .08  0 0 0 0 .03  0 0 0 .9 -.3" /></filter>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#081230" /><stop offset=".5" stopColor="#25204a" /><stop offset=".82" stopColor="#7d3f63" /><stop offset="1" stopColor="#d9826a" /></linearGradient>
            <linearGradient id="deskTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a3e23" /><stop offset="1" stopColor="#8a5530" /></linearGradient>
            <linearGradient id="deskFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2112" /><stop offset="1" stopColor="#1a0e08" /></linearGradient>
            <linearGradient id="beige" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efe5cc" /><stop offset=".55" stopColor="#ddd1b2" /><stop offset="1" stopColor="#bfb18f" /></linearGradient>
            <linearGradient id="beigeSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b6a885" /><stop offset="1" stopColor="#8e8263" /></linearGradient>
            <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset=".35" stopColor="#fff" stopOpacity=".05" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
            <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffdca0" stopOpacity=".5" /><stop offset="1" stopColor="#ffdca0" stopOpacity="0" /></linearGradient>
            <linearGradient id="moonbeam" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fb4ff" stopOpacity=".16" /><stop offset="1" stopColor="#9fb4ff" stopOpacity="0" /></linearGradient>
            <linearGradient id="curtain" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a2a1a" /><stop offset=".35" stopColor="#8a4630" /><stop offset=".6" stopColor="#6a3220" /><stop offset="1" stopColor="#8a4630" /></linearGradient>
            <linearGradient id="chair" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0d0806" /><stop offset=".45" stopColor="#2a1a12" /><stop offset="1" stopColor="#0d0806" /></linearGradient>
            <radialGradient id="lampLight" cx="0.29" cy="0.66" r="0.42"><stop offset="0" stopColor="#ffc47a" stopOpacity=".55" /><stop offset=".5" stopColor="#ff9f5a" stopOpacity=".16" /><stop offset="1" stopColor="#ff9f5a" stopOpacity="0" /></radialGradient>
            <radialGradient id="pcLight" cx="0.5" cy="0.47" r="0.3"><stop offset="0" stopColor="#8fbcff" stopOpacity=".42" /><stop offset="1" stopColor="#8fbcff" stopOpacity="0" /></radialGradient>
            <radialGradient id="keyGlow" cx="0.5" cy="0.2" r="0.6"><stop offset="0" stopColor="#a9c8ff" stopOpacity=".35" /><stop offset="1" stopColor="#a9c8ff" stopOpacity="0" /></radialGradient>
            <radialGradient id="dark" cx="0.48" cy="0.5" r="0.78"><stop offset=".45" stopColor="#000" stopOpacity="0" /><stop offset=".8" stopColor="#000" stopOpacity=".45" /><stop offset="1" stopColor="#000" stopOpacity=".85" /></radialGradient>
            <radialGradient id="bulb"><stop offset="0" stopColor="#fff6d8" stopOpacity=".95" /><stop offset=".25" stopColor="#ffd98a" stopOpacity=".45" /><stop offset="1" stopColor="#ffb860" stopOpacity="0" /></radialGradient>
            <radialGradient id="moonGlow"><stop offset="0" stopColor="#fff4cf" stopOpacity=".55" /><stop offset="1" stopColor="#fff4cf" stopOpacity="0" /></radialGradient>
            <radialGradient id="mug" cx=".35" cy=".4" r=".8"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#d9cbb0" /></radialGradient>
            <radialGradient id="pot" cx=".3" cy=".3" r=".9"><stop offset="0" stopColor="#d88a5c" /><stop offset="1" stopColor="#8a4628" /></radialGradient>
            <filter id="blur6"><feGaussianBlur stdDeviation="6" /></filter>
            <filter id="blur2"><feGaussianBlur stdDeviation="2" /></filter>
            <clipPath id="screenClip"><rect x="672" y="372" width="256" height="186" rx="16" /></clipPath>
            <clipPath id="deskClip"><polygon points="-40,608 1640,608 1700,712 -100,712" /></clipPath>
            <clipPath id="wallClip"><rect width="1600" height="612" /></clipPath>
            <pattern id="cork" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#9a6a40" /><circle cx="2" cy="3" r="1" fill="#7d5230" /><circle cx="6" cy="6" r=".8" fill="#b07c4c" /></pattern>
          </defs>

          {/* ---------------- back layer: wall, window, board, shelf ---------------- */}
          <g style={L(10)}>
            <rect x="-40" y="-30" width="1680" height="680" fill="url(#wall)" />
            <rect x="-40" y="-30" width="1680" height="680" fill="url(#paper)" />
            <rect x="-40" y="-30" width="1680" height="680" filter="url(#grain)" opacity=".6" />
            {/* skirting shadow where wall meets desk */}
            <rect x="-40" y="580" width="1680" height="32" fill="#000" opacity=".25" filter="url(#blur6)" />

            {/* window onto a Kerala night */}
            <g>
              <rect x="1100" y="96" width="440" height="484" rx="4" fill="#24160e" />
              <rect x="1118" y="114" width="404" height="448" fill="url(#sky)" />
              {Array.from({ length: 46 }, (_, i) => (
                <circle key={i} cx={1124 + ((i * 97) % 396)} cy={122 + ((i * 53) % 250)} r={i % 6 === 0 ? 1.7 : 0.9} fill="#fff" opacity={0.45 + (i % 3) * 0.2} className="twinkle" style={{ animationDelay: `${(i % 7) * 0.4}s` }} />
              ))}
              <circle cx="1446" cy="196" r="90" fill="url(#moonGlow)" />
              <circle cx="1446" cy="196" r="27" fill="#fff1c7" />
              <circle cx="1438" cy="190" r="5" fill="#e9dcae" opacity=".7" /><circle cx="1456" cy="206" r="3.5" fill="#e9dcae" opacity=".7" />
              {/* distant hills + a tiled-roof house with one lit window */}
              <path d="M1118 500 C1200 470 1280 488 1340 476 C1410 462 1470 482 1522 470 L1522 562 L1118 562 Z" fill="#141029" />
              <g fill="#0c0a18">
                <rect x="1158" y="500" width="96" height="40" />
                <polygon points="1146,502 1206,466 1266,502" />
                <rect x="1196" y="512" width="16" height="14" fill="#ffcf7a" opacity=".85" />
              </g>
              {/* coconut palms */}
              <g fill="#07060f">
                <path d="M1226 562 C1232 470 1248 398 1284 334 L1292 338 C1258 402 1244 474 1240 562 Z" />
                <path d="M1287 336 c-42 -16 -86 -6 -118 24 c36 -18 74 -20 112 -16 Z M1287 336 c10 -40 46 -68 90 -74 c-36 18 -62 44 -80 78 Z M1287 336 c36 -22 82 -16 114 12 c-40 -10 -76 -6 -108 6 Z M1287 336 c-26 -34 -70 -46 -108 -38 c40 4 74 22 100 46 Z M1287 336 c-6 36 -32 68 -70 84 c28 -26 46 -54 58 -88 Z M1287 336 c18 28 20 62 6 94 c-2 -32 -6 -62 -16 -90 Z" />
                <path d="M1424 562 C1418 500 1406 452 1384 412 L1391 408 C1414 450 1428 498 1436 562 Z" />
                <path d="M1386 410 c-36 -8 -72 2 -98 28 c32 -16 64 -18 96 -12 Z M1386 410 c8 -32 38 -54 74 -58 c-30 16 -50 36 -66 64 Z M1386 410 c30 -16 66 -10 92 12 c-32 -8 -60 -4 -86 6 Z M1386 410 c-12 26 -36 44 -66 50 c22 -14 40 -32 54 -54 Z" />
              </g>
              {/* glass reflection + frame */}
              <polygon points="1118,114 1240,114 1150,562 1118,562" fill="#fff" opacity=".04" />
              <rect x="1314" y="114" width="12" height="448" fill="#24160e" />
              <rect x="1118" y="330" width="404" height="12" fill="#24160e" />
              <rect x="1086" y="562" width="468" height="22" rx="3" fill="#3d281b" />
              <rect x="1086" y="562" width="468" height="4" fill="#6a4a32" />
              {/* plant on the sill */}
              <path d="M1458 562 l8 -30 h40 l8 30 Z" fill="url(#pot)" />
              <g stroke="#3f7a3a" strokeWidth="6" fill="none" strokeLinecap="round"><path d="M1486 532 q-22 -42 -48 -48" /><path d="M1486 532 q6 -52 32 -66" /><path d="M1486 532 q-4 -38 -8 -64" /></g>
              {/* curtains */}
              <path d="M1072 76 C1094 250 1062 430 1092 610 L1046 610 C1024 430 1056 250 1038 76 Z" fill="url(#curtain)" />
              <path d="M1548 76 C1526 260 1556 440 1536 610 L1582 610 C1604 440 1572 260 1590 76 Z" fill="url(#curtain)" />
              <rect x="1020" y="68" width="590" height="10" rx="5" fill="#2a1a10" />
            </g>

            {/* moonlight through the window */}
            <polygon points="1118,114 1522,114 1180,612 760,612" fill="url(#moonbeam)" style={{ mixBlendMode: 'screen' }} />

            {/* corkboard with my things pinned up */}
            <g>
              <rect x="104" y="92" width="432" height="244" rx="6" fill="#4a2e1a" />
              <rect x="118" y="106" width="404" height="216" fill="url(#cork)" />
              <rect x="118" y="106" width="404" height="216" fill="#000" opacity=".12" />
              <g transform="rotate(-4 190 200)"><rect x="142" y="128" width="112" height="132" fill="#000" opacity=".25" transform="translate(4 5)" filter="url(#blur2)" /><rect x="140" y="126" width="112" height="132" fill="#f7f2e6" /><rect x="150" y="136" width="92" height="88" fill="#0f3442" /><ellipse cx="186" cy="180" rx="24" ry="10" fill="#f08a3c" /><ellipse cx="214" cy="194" rx="14" ry="6" fill="#f7f2e6" /><circle cx="170" cy="160" r="6" fill="#3f8a4a" opacity=".8" /><text x="195" y="248" fontSize="13" textAnchor="middle" fill="#333" fontFamily="cursive">koi ♡</text></g>
              <g transform="rotate(3 330 190)"><rect x="279" y="130" width="122" height="98" fill="#000" opacity=".25" filter="url(#blur2)" /><rect x="275" y="126" width="122" height="98" fill="#f3efe4" /><text x="336" y="146" fontSize="12" textAnchor="middle" fill="#111" fontFamily="Georgia, serif" fontWeight="700">THE MARGINS</text><rect x="285" y="154" width="102" height="2" fill="#111" /><rect x="285" y="162" width="60" height="46" fill="#9a9a9a" /><rect x="350" y="164" width="36" height="3" fill="#888" /><rect x="350" y="172" width="36" height="3" fill="#888" /><rect x="350" y="180" width="30" height="3" fill="#888" /><rect x="350" y="188" width="36" height="3" fill="#888" /><rect x="350" y="196" width="24" height="3" fill="#888" /></g>
              <g transform="rotate(-6 455 170)"><rect x="412" y="130" width="94" height="90" fill="#000" opacity=".22" filter="url(#blur2)" /><rect x="408" y="126" width="94" height="90" fill="#ffe27a" /><text x="455" y="160" fontSize="16" textAnchor="middle" fill="#5a3a00" fontFamily="cursive">kadala</text><text x="455" y="183" fontSize="12" textAnchor="middle" fill="#5a3a00" fontFamily="cursive">+ puttu ✓</text></g>
              <g transform="rotate(5 330 280)"><rect x="268" y="246" width="130" height="58" fill="#0d0d0d" /><text x="333" y="272" fontSize="12" textAnchor="middle" fill="#ececec" fontFamily="monospace">VIEW SOURCE</text><text x="333" y="291" fontSize="10" textAnchor="middle" fill="#ff4a3d" fontFamily="monospace">{'</>'}</text></g>
              <g transform="rotate(-3 460 270)"><rect x="418" y="236" width="90" height="66" fill="#f8c9d4" /><text x="463" y="264" fontSize="12" textAnchor="middle" fill="#6b2235" fontFamily="cursive">EY · SAP</text><text x="463" y="284" fontSize="11" textAnchor="middle" fill="#6b2235" fontFamily="cursive">mon–fri</text></g>
              {[[195, 130], [336, 128], [455, 130], [333, 248], [463, 238]].map(([x, y], i) => <g key={i}><circle cx={x + 2} cy={y + 3} r="5" fill="#000" opacity=".3" /><circle cx={x} cy={y} r="5" fill="#d23b3b" /><circle cx={x - 1.5} cy={y - 1.5} r="1.6" fill="#ff9a9a" /></g>)}
            </g>

            {/* poster + two little framed photos */}
            <g transform="rotate(2 665 200)">
              <rect x="586" y="108" width="170" height="222" fill="#000" opacity=".35" filter="url(#blur6)" />
              <rect x="580" y="102" width="170" height="222" fill="#141414" />
              <text x="665" y="154" fontSize="23" textAnchor="middle" fill="#ececec" fontFamily="Georgia, serif" fontStyle="italic">write it</text>
              <text x="665" y="183" fontSize="23" textAnchor="middle" fill="#ececec" fontFamily="Georgia, serif" fontStyle="italic">down.</text>
              {Array.from({ length: 72 }, (_, i) => <rect key={i} x={598 + (i % 12) * 11} y={212 + Math.floor(i / 12) * 11} width="5" height="5" fill="#ececec" opacity={((i * 37) % 10) / 10 > (i % 12) / 13 ? 0.85 : 0.1} />)}
            </g>
            <g><rect x="800" y="128" width="96" height="76" fill="#000" opacity=".3" filter="url(#blur2)" transform="translate(3 4)" /><rect x="800" y="128" width="96" height="76" fill="#6a4a2c" /><rect x="808" y="136" width="80" height="60" fill="#d9b48a" /><circle cx="836" cy="160" r="10" fill="#7a4a38" /><circle cx="860" cy="164" r="9" fill="#3a2a22" /><rect x="808" y="176" width="80" height="20" fill="#4f7a8a" /></g>
            <g><rect x="914" y="150" width="70" height="88" fill="#000" opacity=".3" filter="url(#blur2)" transform="translate(3 4)" /><rect x="914" y="150" width="70" height="88" fill="#2a1a10" /><rect x="921" y="157" width="56" height="74" fill="#efe6d2" /><text x="949" y="190" fontSize="11" textAnchor="middle" fill="#3a2a22" fontFamily="Georgia, serif" fontStyle="italic">B.Tech</text><text x="949" y="206" fontSize="10" textAnchor="middle" fill="#3a2a22" fontFamily="Georgia, serif">IT · 2026</text></g>

            {/* bookshelf with a radio */}
            <g>
              <rect x="40" y="404" width="320" height="16" fill="#3d2618" />
              <rect x="40" y="420" width="320" height="12" fill="#000" opacity=".3" filter="url(#blur2)" />
              {(() => { let x = 54; return BOOKS.map(([c, w, h], i) => { const el = <g key={i}><rect x={x} y={404 - h} width={w} height={h} fill={c} rx="1.5" /><rect x={x + 2} y={404 - h + 10} width={w - 4} height="3" fill="#fff" opacity=".18" /><rect x={x + w - 3} y={404 - h} width="3" height={h} fill="#000" opacity=".18" /></g>; x += w + 3; return el }) })()}
              <g transform="translate(236 344)"><rect width="110" height="60" rx="8" fill="#c94f3a" /><rect x="6" y="6" width="98" height="10" rx="3" fill="#000" opacity=".15" /><circle cx="30" cy="38" r="15" fill="#2a1a12" /><circle cx="30" cy="38" r="9" fill="#3a2a20" />{[0, 1, 2, 3].map((i) => <rect key={i} x="54" y={28 + i * 6} width="44" height="2.5" fill="#2a1a12" />)}<rect x="88" y="-22" width="3" height="24" fill="#888" transform="rotate(20 89 0)" /></g>
            </g>

            {/* fairy lights with bloom */}
            <path d={`M30 270 ${BULBS.map((b) => `L${b.x} ${b.y - 5}`).join(' ')} L1100 286`} stroke="#2a1c10" strokeWidth="2" fill="none" />
            {BULBS.map((b, i) => (
              <g key={i} className="twinkle" style={{ animationDelay: `${b.d}s` }}>
                <circle cx={b.x} cy={b.y} r="26" fill="url(#bulb)" />
                <circle cx={b.x} cy={b.y} r="3.6" fill={b.c} />
              </g>
            ))}
          </g>

          {/* ---------------- middle layer: desk and everything on it ---------------- */}
          <g style={L(22)}>
            {/* desk: perspective top, wood grain, front edge */}
            <polygon points="-40,608 1640,608 1700,712 -100,712" fill="url(#deskTop)" />
            <g clipPath="url(#deskClip)"><rect x="-100" y="600" width="1800" height="120" filter="url(#woodgrain)" opacity=".55" /></g>
            <polygon points="-40,608 1640,608 1644,614 -44,614" fill="#000" opacity=".25" />
            <rect x="-100" y="712" width="1800" height="10" fill="#a06a40" />
            <rect x="-100" y="722" width="1800" height="300" fill="url(#deskFront)" />
            <rect x="130" y="760" width="380" height="120" rx="6" fill="#1c0f08" stroke="#3a2214" />
            <rect x="1090" y="760" width="380" height="120" rx="6" fill="#1c0f08" stroke="#3a2214" />
            <rect x="290" y="812" width="60" height="8" rx="4" fill="#8a6038" /><rect x="1250" y="812" width="60" height="8" rx="4" fill="#8a6038" />

            {/* lamp + its pool of light */}
            <polygon points="398,500 520,500 680,700 250,700" fill="url(#cone)" style={{ mixBlendMode: 'screen' }} />
            <ellipse cx="460" cy="690" rx="190" ry="34" fill="#ffcf8a" opacity=".22" filter="url(#blur6)" />
            {DUST.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#fff3d6" opacity=".55" className="dust" style={{ animationDelay: `${d.d}s`, animationDuration: `${d.dur}s` }} />)}
            <ellipse cx="474" cy="668" rx="58" ry="12" fill="#000" opacity=".35" filter="url(#blur2)" />
            <ellipse cx="470" cy="662" rx="48" ry="10" fill="#244a37" />
            <rect x="422" y="652" width="96" height="10" rx="5" fill="#2f6b4f" />
            <path d="M470 654 L470 604 L430 542" stroke="#1f3a2c" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="470" cy="604" r="7" fill="#2f6b4f" />
            <path d="M386 514 Q430 456 506 482 L492 522 Q444 504 400 532 Z" fill="#2f6b4f" />
            <path d="M398 500 Q434 470 486 480" stroke="#6fb08a" strokeWidth="3" fill="none" opacity=".6" />
            <ellipse cx="447" cy="522" rx="47" ry="9" fill="#fff0c8" />

            {/* headphones lying flat */}
            <g transform="translate(548 628)"><ellipse cx="50" cy="44" rx="62" ry="9" fill="#000" opacity=".35" filter="url(#blur2)" /><path d="M14 36 Q50 -6 86 36" stroke="#1b1b1f" strokeWidth="8" fill="none" strokeLinecap="round" /><path d="M18 30 Q50 0 82 30" stroke="#3a3a42" strokeWidth="2" fill="none" /><ellipse cx="14" cy="38" rx="17" ry="9" fill="#26262c" /><ellipse cx="86" cy="38" rx="17" ry="9" fill="#26262c" /><ellipse cx="14" cy="36" rx="11" ry="5" fill="#ff8a7a" opacity=".75" /><ellipse cx="86" cy="36" rx="11" ry="5" fill="#ff8a7a" opacity=".75" /></g>

            {/* books on the desk + rubik's cube */}
            <ellipse cx="320" cy="668" rx="96" ry="10" fill="#000" opacity=".35" filter="url(#blur2)" />
            <rect x="244" y="644" width="160" height="20" fill="#8c4a6b" rx="2" /><rect x="244" y="644" width="160" height="4" fill="#fff" opacity=".15" />
            <rect x="256" y="624" width="138" height="20" fill="#2f4f6b" rx="2" /><rect x="256" y="624" width="138" height="4" fill="#fff" opacity=".15" />
            <rect x="250" y="606" width="128" height="18" fill="#c9a35b" rx="2" /><rect x="250" y="606" width="128" height="4" fill="#fff" opacity=".2" />
            <g transform="translate(1010 640)"><rect x="2" y="30" width="36" height="6" fill="#000" opacity=".3" filter="url(#blur2)" />{[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={c * 11.5} y={r * 11.5} width="10.5" height="10.5" rx="1.5" fill={['#e23b3b', '#f2c12e', '#2f8fde', '#3fae6a', '#f08a3c', '#fff'][(r * 3 + c * 2) % 6]} />))}</g>

            {/* the computer */}
            <ellipse cx="800" cy="440" rx="380" ry="260" fill="url(#pcLight)" style={{ mixBlendMode: 'screen' }} />
            <ellipse cx="800" cy="664" rx="200" ry="20" fill="#000" opacity=".4" filter="url(#blur6)" />
            <ellipse cx="1052" cy="672" rx="70" ry="12" fill="#000" opacity=".4" filter="url(#blur6)" />
            <g style={{ cursor: 'pointer' }} onClick={powerOn} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
              {/* stand */}
              <polygon points="748,596 852,596 876,642 724,642" fill="url(#beigeSide)" />
              <ellipse cx="800" cy="644" rx="96" ry="12" fill="#cfc2a2" />
              {/* CRT body: depth behind, then the front */}
              <path d="M660 340 L940 340 L970 318 L690 318 Z" fill="#d3c6a6" />
              <path d="M940 340 L970 318 L970 572 L940 598 Z" fill="url(#beigeSide)" />
              <rect x="634" y="338" width="332" height="262" rx="20" fill="url(#beige)" stroke="#a89a78" />
              <rect x="636" y="340" width="328" height="6" rx="3" fill="#fff" opacity=".5" />
              <rect x="658" y="360" width="284" height="210" rx="22" fill="#8a8068" />
              <rect x="664" y="366" width="272" height="198" rx="20" fill="#2a2a2a" />
              <rect ref={screen} x="672" y="372" width="256" height="186" rx="16" fill="#1d3f7a" />
              <g clipPath="url(#screenClip)">
                <image href="/bliss.jpg" x="672" y="372" width="256" height="186" preserveAspectRatio="xMidYMid slice" />
                {[0, 1, 2, 3].map((i) => <g key={i}><rect x="684" y={384 + i * 30} width="15" height="15" rx="2" fill="#fff" opacity=".9" /><rect x="682" y={401 + i * 30} width="19" height="3" fill="#fff" opacity=".7" /></g>)}
                <rect x="722" y="406" width="146" height="100" fill="#ece9d8" stroke="#0a246a" strokeWidth="2" />
                <rect x="722" y="406" width="146" height="15" fill="#2459d6" />
                <rect x="853" y="409" width="11" height="9" rx="2" fill="#d9532f" />
                {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="732" y={430 + i * 13} width={110 - (i % 2) * 30} height="4" fill="#9a9a9a" />)}
                <rect x="672" y="545" width="256" height="13" fill="#245edb" />
                <rect x="672" y="545" width="42" height="13" rx="4" fill="#3c9a3c" />
                {Array.from({ length: 31 }, (_, i) => <rect key={i} x="672" y={372 + i * 6} width="256" height="1.4" fill="#000" opacity=".14" />)}
                <rect x="672" y="372" width="256" height="186" fill="url(#glass)" />
                <ellipse cx="740" cy="400" rx="70" ry="26" fill="#fff" opacity=".07" />
                <rect x="672" y="372" width="256" height="186" fill={hover ? '#fff' : '#000'} opacity={hover ? 0.1 : 0} style={{ transition: 'opacity .3s' }} />
              </g>
              <text x="800" y="588" textAnchor="middle" fontSize="11" fill="#7d7058" fontFamily="monospace" letterSpacing="3">abhi</text>
              <rect x="880" y="580" width="40" height="8" rx="2" fill="#bfb18f" />
              <circle cx="930" cy="584" r="4" fill="#5cff7a" className="twinkle" style={{ animationDuration: '3s' }} />
              <circle cx="930" cy="584" r="10" fill="#5cff7a" opacity=".2" />
              <g transform="rotate(8 950 368)"><rect x="926" y="344" width="58" height="54" fill="#000" opacity=".2" transform="translate(3 4)" /><rect x="926" y="344" width="58" height="54" fill="#ffe27a" /><rect x="926" y="344" width="58" height="8" fill="#f2cf5a" /><text x="955" y="378" fontSize="14" textAnchor="middle" fill="#5a3a00" fontFamily="cursive">hi ♡</text></g>
              {/* tower */}
              <path d="M1080 440 L1104 424 L1104 640 L1080 656 Z" fill="url(#beigeSide)" />
              <path d="M986 440 L1080 440 L1104 424 L1010 424 Z" fill="#d3c6a6" />
              <rect x="984" y="438" width="98" height="220" rx="8" fill="url(#beige)" stroke="#a89a78" />
              <rect x="998" y="462" width="70" height="10" rx="2" fill="#a89a78" /><rect x="998" y="484" width="70" height="10" rx="2" fill="#a89a78" />
              <rect x="1010" y="466" width="30" height="2" fill="#6a5f48" />
              {Array.from({ length: 7 }, (_, i) => <rect key={i} x="1002" y={556 + i * 10} width="62" height="3" rx="1.5" fill="#a89a78" />)}
              <circle cx="1066" cy="530" r="4" fill="#5cff7a" /><circle cx="1066" cy="530" r="9" fill="#5cff7a" opacity=".2" />
              {/* keyboard with the screen's glow on it */}
              <ellipse cx="800" cy="696" rx="210" ry="14" fill="#000" opacity=".35" filter="url(#blur2)" />
              <polygon points="622,662 978,662 1002,700 598,700" fill="url(#beige)" stroke="#a89a78" />
              <polygon points="598,700 1002,700 1000,708 600,708" fill="#a89a78" />
              {Array.from({ length: 3 }, (_, r) => Array.from({ length: 17 }, (_, c) => <rect key={`${r}-${c}`} x={618 + c * 21 - r * 4} y={666 + r * 10} width="17" height="7.5" rx="1.4" fill="#e1d6bb" stroke="#b1a483" strokeWidth=".6" />))}
              <rect x="690" y="696" width="200" height="0" />
              <polygon points="622,662 978,662 1002,700 598,700" fill="url(#keyGlow)" style={{ mixBlendMode: 'screen' }} />
              {/* mouse */}
              <ellipse cx="1050" cy="694" rx="22" ry="8" fill="#000" opacity=".3" filter="url(#blur2)" />
              <ellipse cx="1048" cy="686" rx="20" ry="12" fill="url(#beige)" stroke="#a89a78" />
              <path d="M1048 674 L1048 686" stroke="#a89a78" />
            </g>

            {/* chai */}
            <g>
              <ellipse cx="1166" cy="676" rx="32" ry="7" fill="#000" opacity=".35" filter="url(#blur2)" />
              <rect x="1140" y="626" width="48" height="48" rx="7" fill="url(#mug)" />
              <ellipse cx="1164" cy="628" rx="24" ry="5" fill="#8a5a36" />
              <path d="M1188 636 q18 2 16 16 q-2 14 -16 14" stroke="#e8dcc4" strokeWidth="6" fill="none" />
              <text x="1164" y="656" textAnchor="middle" fontSize="11" fill="#8a5a36" fontFamily="cursive">chai</text>
              {[0, 1, 2].map((i) => <path key={i} d={`M${1152 + i * 11} 618 q-9 -15 0 -28 q9 -13 0 -26`} stroke="#fff" strokeWidth="2.5" fill="none" opacity=".35" className="steam" style={{ animationDelay: `${i * 0.7}s` }} />)}
            </g>

            {/* plant */}
            <ellipse cx="1250" cy="676" rx="44" ry="8" fill="#000" opacity=".35" filter="url(#blur2)" />
            <path d="M1218 674 l7 -40 h52 l7 40 Z" fill="url(#pot)" />
            <rect x="1222" y="632" width="58" height="8" rx="2" fill="#b86a42" />
            <g><path d="M1250 634 c-32 -22 -44 -64 -32 -96 c16 32 28 62 32 96 Z" fill="#4f8a3c" /><path d="M1250 634 c22 -32 54 -44 82 -36 c-28 10 -56 24 -82 36 Z" fill="#5d9a46" /><path d="M1250 634 c-8 -44 6 -82 32 -104 c-10 34 -20 70 -32 104 Z" fill="#437a32" /><path d="M1250 634 c-28 -8 -54 -32 -60 -60 c22 20 42 38 60 60 Z" fill="#5d9a46" /><path d="M1250 634 c10 -24 30 -36 52 -36 c-20 8 -36 20 -52 36 Z" fill="#6aa852" /></g>

            {/* a little pixel cat */}
            <g transform="translate(1338 594)">
              <ellipse cx="40" cy="82" rx="46" ry="7" fill="#000" opacity=".35" filter="url(#blur2)" />
              {CAT.flatMap((row, y) => row.split('').map((ch, x) => ch === '.' ? null : <rect key={`${x}-${y}`} x={x * 8} y={y * 8} width="8" height="8" fill={CAT_COLORS[ch]} />))}
              <path d="M80 64 q24 -6 20 -30" stroke="#e8954a" strokeWidth="8" fill="none" strokeLinecap="square" className="tail" />
            </g>
          </g>

          {/* ---------------- front layer: the chair ---------------- */}
          <g style={L(40)}>
            <path d="M600 1040 C604 902 650 852 800 846 C950 852 996 902 1000 1040 Z" fill="url(#chair)" />
            <path d="M640 900 C660 868 720 856 800 854 C880 856 940 868 960 900" stroke="#4a3022" strokeWidth="3" fill="none" opacity=".6" />
            <path d="M700 960 C740 940 860 940 900 960" stroke="#000" strokeWidth="2" fill="none" opacity=".5" />
          </g>

          {/* light falloff + warm lamp light over everything */}
          <rect width="1600" height="1000" fill="url(#lampLight)" style={{ mixBlendMode: 'screen' }} pointerEvents="none" />
          <rect width="1600" height="1000" fill="url(#dark)" pointerEvents="none" />
        </svg>
      </div>

      {/* words over the scene */}
      <div className={`absolute inset-x-0 bottom-[10vh] text-center pointer-events-none transition-opacity duration-500 ${zoom ? 'opacity-0' : 'opacity-100'}`}>
        <p className="room-hint text-[#f6e6cc] text-[15px] tracking-wide" style={{ textShadow: '0 1px 8px #000' }}>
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

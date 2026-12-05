'use client'

import { useState } from 'react'

type Featured = {
  id: string
  name: string
  emoji: string
  tagline: string
  about: string
  stack: string[]
  highlights: string[]
  live?: string
  repo: string
  preview: 'iframe' | 'image' | 'none'
  image?: string
}

const GH = 'https://github.com/abhiramiramadas'

export const featured: Featured[] = [
  {
    id: 'observatory',
    name: 'The Observatory',
    emoji: '🔭',
    tagline: 'A public log of things I am trying to understand.',
    about:
      'My portfolio shows what I build; the Observatory shows what I investigate. Every topic becomes a small research piece with sources, claims labelled by confidence, something interactive, and a public record of what I got wrong.',
    stack: ['Astro', 'JavaScript', 'JSON content', 'GitHub Pages'],
    highlights: [
      'Star-chart home page linking investigations and concepts',
      'Investigation 001: delimitation, with a 5-rule seat simulator',
      'Errata page for every belief I had to correct',
    ],
    live: 'https://abhiramiramadas.github.io/observatory/',
    repo: `${GH}/observatory`,
    preview: 'iframe',
  },
  {
    id: 'attention-atlas',
    name: 'Attention Atlas',
    emoji: '🧠',
    tagline: 'A Transformer from scratch, and a map of what every head learned.',
    about:
      'A Transformer built in PyTorch straight from "Attention Is All You Need", trained on copy, reverse, sort and addition, with an interactive atlas of every attention head.',
    stack: ['Python', 'PyTorch', 'Transformers', 'D3-style viz'],
    highlights: [
      '664K-parameter model, all four tasks trained on CPU in ~6 min',
      '97.7–100% exact-sequence accuracy on unseen examples',
      'Heads discover diagonals, anti-diagonals and digit alignment on their own',
    ],
    live: 'https://abhiramiramadas.github.io/attention-atlas/',
    repo: `${GH}/attention-atlas`,
    preview: 'image',
    image: '/projects/attention-atlas.png',
  },
  {
    id: 'depscope',
    name: 'depscope',
    emoji: '📦',
    tagline: 'A cleanup plan for any Node.js project, with proof.',
    about:
      'Runs unused-dependency, vulnerability and outdated checks locally and merges them into one ordered plan, so a package you are about to remove is not also told to upgrade.',
    stack: ['Node.js', 'CLI', 'Zero dependencies', 'GitHub Actions CI'],
    highlights: [
      'Keep / Remove / Review verdict for every package, with file:line proof',
      'Copy-paste fix commands with risk labels',
      'One offline HTML report; never edits your project',
    ],
    repo: `${GH}/depscope`,
    preview: 'image',
    image: '/projects/depscope.png',
  },
  {
    id: 'newspaper',
    name: 'The Daily Abby',
    emoji: '📰',
    tagline: 'A personal newspaper that prints itself every morning.',
    about:
      'A GitHub Actions pipeline gathers feeds and channels I follow, weighs them by my interests, and lays out a dated edition (web + PDF) at 5:17 AM IST, with a searchable archive of every past issue.',
    stack: ['Python', 'Gemini API', 'GitHub Actions', 'Jinja templates'],
    highlights: [
      'Interest-weighted story selection across four desks',
      'HTML + PDF edition every day',
      'Self-archiving: each run commits its edition back to the repo',
    ],
    live: 'https://abhiramiramadas.github.io/newspaper/',
    repo: `${GH}/newspaper`,
    preview: 'iframe',
  },
  {
    id: 'observations',
    name: 'Observations',
    emoji: '📼',
    tagline: 'Notes stored as cassette tapes, played on a retro TV.',
    about:
      'A tiny personal site for blogs, observations and side quests. Plain HTML/CSS/JS with an in-browser editor, local drafts, and Firebase publishing locked to the owner account.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'Netlify'],
    highlights: [
      'Retro TV + cassette reader for short notes',
      'In-page editor with ?edit mode',
      'No build step at all',
    ],
    live: 'https://abbyobservations.netlify.app/',
    repo: `${GH}/observations`,
    preview: 'iframe',
  },
]

const experiments = [
  { name: 'Cluck-o-Clock', link: 'https://v0-cluckoclock.vercel.app/', desc: 'Fun alarm app' },
  { name: 'Droplet', link: 'https://amazing-alfajores-61b61e.netlify.app/', desc: 'Water tracker' },
  { name: 'Flappy Bird', link: 'https://abhiramiramadas.github.io/flappy-bird/', desc: 'Browser game' },
  { name: 'Tic-Tac-Toe', link: 'https://roaring-blini-15df9c.netlify.app/', desc: 'Classic game' },
  { name: 'Weatherella', link: `${GH}/weatherella`, desc: 'Weather app' },
]

function Btn({ href, children, primary }: { href: string; children: React.ReactNode; primary?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={`xp-btn ${primary ? 'xp-btn-primary' : ''}`}
    >
      {children}
    </a>
  )
}

function Detail({ p, onBack }: { p: Featured; onBack: () => void }) {
  return (
    <div className="flex flex-col h-full">
      {/* IE-style address bar */}
      <div className="flex items-center gap-2 px-2 py-1.5 bg-[#ece9d8] border-b border-[#aca899] text-xs">
        <button onClick={onBack} className="xp-btn">← Back</button>
        <span className="text-gray-600">Address</span>
        <div className="flex-1 bg-white border border-[#7f9db9] px-2 py-1 truncate text-gray-800 font-mono">
          {p.live || p.repo}
        </div>
        {p.live && <Btn href={p.live} primary>Go ↗</Btn>}
      </div>

      <div className="flex-1 overflow-y-auto bg-white">
        <div className="p-5">
          <div className="flex items-start gap-3 mb-3">
            <span className="text-4xl leading-none">{p.emoji}</span>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">{p.name}</h1>
              <p className="text-sm text-gray-600">{p.tagline}</p>
            </div>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">{p.about}</p>
          <ul className="text-sm text-gray-700 space-y-1 mb-3">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-2"><span className="text-[#316ac5]">▸</span>{h}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {p.stack.map((s) => (
              <span key={s} className="text-[11px] px-2 py-0.5 bg-[#e8eef9] text-[#1d4ea0] rounded border border-[#c3d3ef]">{s}</span>
            ))}
          </div>
          <div className="flex gap-2 mb-4">
            {p.live && <Btn href={p.live} primary>▶ Open live site</Btn>}
            <Btn href={p.repo}>{'</>'} View code</Btn>
          </div>

          {p.preview === 'iframe' && p.live && (
            <div className="border border-[#7f9db9] rounded overflow-hidden">
              <div className="text-[11px] px-2 py-1 bg-[#ece9d8] border-b border-[#aca899] text-gray-600">Live preview</div>
              <iframe src={p.live} title={`${p.name} preview`} className="w-full h-[380px] bg-white" loading="lazy" />
            </div>
          )}
          {p.preview === 'image' && p.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.image} alt={`${p.name} screenshot`} className="w-full rounded border border-[#7f9db9]" />
          )}
        </div>
      </div>
    </div>
  )
}

export function ProjectsContent({ initial }: { initial?: string }) {
  const [openId, setOpenId] = useState<string | null>(initial ?? null)
  const open = featured.find((f) => f.id === openId)

  if (open) return <Detail p={open} onBack={() => setOpenId(null)} />

  return (
    <div className="flex h-full min-h-[400px] bg-white text-gray-800">
      {/* Explorer side panel */}
      <aside className="hidden sm:block w-[170px] shrink-0 p-3 text-xs" style={{ background: 'linear-gradient(180deg,#7ba2e7 0%,#6375d6 100%)' }}>
        <div className="bg-white/90 rounded mb-3 overflow-hidden">
          <div className="px-2 py-1 font-bold text-[#215dc6] bg-gradient-to-r from-white to-[#c6d3f7]">Project Tasks</div>
          <div className="p-2 space-y-1.5">
            <a className="block text-[#215dc6] hover:underline" href={GH} target="_blank" rel="noopener noreferrer">🐙 All repos on GitHub</a>
            <button className="block text-left text-[#215dc6] hover:underline" onClick={() => setOpenId('observatory')}>🔭 What I&apos;m researching</button>
          </div>
        </div>
        <div className="bg-white/90 rounded overflow-hidden">
          <div className="px-2 py-1 font-bold text-[#215dc6] bg-gradient-to-r from-white to-[#c6d3f7]">Details</div>
          <p className="p-2 text-gray-700 leading-snug">{featured.length} featured builds, {experiments.length} early experiments. Click a project for details and a live preview.</p>
        </div>
      </aside>

      <div className="flex-1 overflow-y-auto p-4">
        <h2 className="text-xs font-bold text-[#215dc6] uppercase tracking-wide border-b border-[#c3d3ef] pb-1 mb-3">Featured</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-5">
          {featured.map((p) => (
            <div
              key={p.id}
              role="button"
              tabIndex={0}
              onClick={() => setOpenId(p.id)}
              onKeyDown={(e) => e.key === 'Enter' && setOpenId(p.id)}
              className="group flex gap-3 p-2.5 rounded border border-transparent hover:border-[#316ac5] hover:bg-[#e8eef9] cursor-pointer transition-colors"
            >
              <span className="text-3xl leading-none pt-0.5">{p.emoji}</span>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold">{p.name}</h3>
                <p className="text-xs text-gray-600 leading-snug">{p.tagline}</p>
                <div className="flex gap-3 mt-1.5 text-[11px]">
                  {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="text-[#215dc6] hover:underline">Live ↗</a>}
                  <a href={p.repo} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="text-[#215dc6] hover:underline">Code ↗</a>
                  <span className="text-gray-400 group-hover:text-gray-600">Details →</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <h2 className="text-xs font-bold text-[#215dc6] uppercase tracking-wide border-b border-[#c3d3ef] pb-1 mb-3">Early experiments</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {experiments.map((p) => (
            <a key={p.name} href={p.link} target="_blank" rel="noopener noreferrer" className="p-2 rounded border border-gray-200 hover:border-[#316ac5] hover:bg-[#e8eef9] transition-colors">
              <h3 className="text-xs font-semibold">{p.name}</h3>
              <p className="text-[11px] text-gray-500">{p.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

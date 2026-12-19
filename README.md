# abhirami's desktop

My portfolio, built as a Windows XP desktop you can click around. Live at **[abhiramiramadas-portfolio.vercel.app](https://abhiramiramadas-portfolio.vercel.app)**.

## Featured projects

| | Project | What it is |
|---|---|---|
| 🔭 | [The Observatory](https://github.com/abhiramiramadas/observatory) · [live](https://abhiramiramadas.github.io/observatory/) | A public log of things I'm investigating, with claims labelled by confidence and an errata page |
| 🧠 | [Attention Atlas](https://github.com/abhiramiramadas/attention-atlas) · [live](https://abhiramiramadas.github.io/attention-atlas/) | A Transformer from scratch in PyTorch, with a map of what every attention head learned |
| 📦 | [depscope](https://github.com/abhiramiramadas/depscope) | Zero-dependency CLI that turns a Node.js project into one ordered cleanup plan |
| 📰 | [The Daily Abby](https://github.com/abhiramiramadas/newspaper) · [live](https://abhiramiramadas.github.io/newspaper/) | A personal newspaper built every morning by GitHub Actions, with a dated archive |
| 📼 | [Observations](https://github.com/abhiramiramadas/observations) · [live](https://abbyobservations.netlify.app/) | Notes as cassette tapes on a retro TV, with an in-browser editor |

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Projects live in `src/components/Projects.tsx`: add an entry to `featured` to put a new one on the desktop.

Built with Next.js, React and Tailwind CSS.

## What I learned

**Drive the layout from a list.** Projects aren't hand-placed: they're entries in a `featured` array, and React components turn each one into a desktop icon and window. Adding a project means adding one entry. This was also my first build-step project (Next.js), unlike my plain-HTML sites.

More on [View Source](https://abhiramiramadas.github.io/view-source/projects/portfolionew.html), where I explain the tech behind my projects in plain words.

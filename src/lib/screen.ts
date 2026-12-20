// The XP desktop can run full-screen or inside the room's monitor (a smaller box).
// Dragging and maximising need the box's size and where it sits on the page.
export function screenBox() {
  if (typeof window === 'undefined') return { left: 0, top: 0, width: 1280, height: 800 }
  const el = document.getElementById('xp-screen')
  if (el && el.dataset.monitor === '1') {
    const r = el.getBoundingClientRect()
    return { left: r.left, top: r.top, width: r.width, height: r.height }
  }
  return { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight }
}

/** Linh vật nhìn theo ngón tay / con trỏ, và phản ứng khi được chạm */
let started = false
let frame = 0
let px = -1
let py = -1

function look() {
  frame = 0
  for (const el of document.querySelectorAll<HTMLElement>('[data-art^="mascots/"]')) {
    const r = el.getBoundingClientRect()
    if (r.bottom < 0 || r.top > innerHeight) continue
    const dx = px - (r.left + r.width / 2)
    const dy = py - (r.top + r.height * 0.45)
    const len = Math.hypot(dx, dy) || 1
    // Gần thì nhìn rõ hướng, xa thì chỉ liếc nhẹ
    const k = Math.min(1, len / 160)
    el.style.setProperty('--lx', ((dx / len) * k).toFixed(2))
    el.style.setProperty('--ly', ((dy / len) * k).toFixed(2))
  }
}

export function startMascotLife() {
  if (started || typeof window === 'undefined') return
  started = true
  addEventListener(
    'pointermove',
    (e) => {
      px = e.clientX
      py = e.clientY
      frame ||= requestAnimationFrame(look)
    },
    { passive: true },
  )
  addEventListener(
    'pointerdown',
    (e) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>('[data-art^="mascots/"]')
      if (el) boop(el)
    },
    { passive: true },
  )
}

/** Chạm vào: lún xuống, bật lên, nhắm mắt cười, vài trái tim bay lên */
export function boop(el: HTMLElement) {
  el.classList.remove('boop')
  void el.offsetWidth
  el.classList.add('boop')
  setTimeout(() => el.classList.remove('boop'), 700)
  for (let i = 0; i < 3; i++) {
    const heart = document.createElement('span')
    heart.className = 'm-float'
    heart.setAttribute('aria-hidden', 'true')
    heart.style.setProperty('--x', `${(i - 1) * 22 + Math.random() * 10 - 5}px`)
    heart.style.setProperty('--r', `${(i - 1) * 18}deg`)
    heart.style.animationDelay = `${i * 70}ms`
    heart.innerHTML = '<svg viewBox="0 0 24 22" width="100%"><path d="M12 6C10 1 2 2 3 9c1 5 9 10 9 10s8-5 9-10c1-7-7-8-9-3Z" fill="var(--c-blush)" stroke="var(--c-outline)" stroke-width="2.2" stroke-linejoin="round"/></svg>'
    el.append(heart)
    setTimeout(() => heart.remove(), 1100)
  }
}

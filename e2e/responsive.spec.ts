import { expect, test, type Page } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'

// Bản sáng chạy giao diện tiếng Việt, bản tối chạy tiếng Anh (chữ dài hơn) để phủ cả hai
/** Điện thoại, iPad dọc, iPad ngang / laptop nhỏ, máy tính, màn lớn */
const WIDTHS = [360, 390, 430, 768, 820, 834, 1024, 1180, 1194, 1366, 1440, 1920]
const THEMES = ['light', 'dark'] as const
const PAGES: [string, string][] = [
  ['today', '/'], ['path', '/path'], ['practice', '/practice'], ['review', '/review'], ['handbook', '/grammar'],
  ['dictionary', '/dictionary'], ['profile', '/profile'], ['settings', '/settings'],
  ['intro-how', '/intro/how'], ['intro-sounds', '/intro/sounds'], ['intro-pinyin', '/intro/pinyin'], ['intro-hanzi', '/intro/hanzi'],
  ['lesson', '/lesson/es.a1.u01'], ['lesson-zh', '/lesson/zh.hsk1.u01'],
  ['grammar', '/unit/es.a1.u01/grammar'], ['reading', '/unit/zh.hsk1.u01/reading'], ['writing', '/unit/zh.hsk1.u01/writing'],
  ['listening', '/unit/es.a1.u01/listening'], ['speaking', '/unit/es.a1.u01/speaking'], ['unit-test', '/unit/es.a1.u01/test'],
  ['quiz', '/practice/quiz'], ['exam', '/exam/es/a1'],
]
const SHOTS = process.env.SHOTS === '1'

/** Trả về danh sách lỗi bố cục của trang đang mở */
async function layoutProblems(page: Page) {
  return page.evaluate(() => {
    const problems: string[] = []
    const vw = document.documentElement.clientWidth
    if (document.documentElement.scrollWidth > vw + 1) problems.push(`cuộn ngang: ${document.documentElement.scrollWidth} > ${vw}`)
    const name = (el: Element) => `${el.tagName.toLowerCase()} "${(el.textContent ?? '').trim().slice(0, 30)}"`
    const hidden = (el: Element) => {
      // Chữ trong mục <details> đang đóng, display:none, visibility:hidden, opacity 0: không hiện ra
      // Chữ vẽ trong tranh SVG (zZ khi ngủ, nốt nhạc) là hình, không phải chữ giao diện
      if (el.closest('svg')) return true
      if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true })) return true
      for (let e: Element | null = el; e; e = e.parentElement) {
        const s = getComputedStyle(e)
        if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) === 0) return true
        if (e.classList.contains('sr-only')) return true
      }
      return false
    }
    // Thanh dưới, đầu trang dính: nằm đè lên nội dung khi cuộn là chủ đích
    const floating = (el: Element) => {
      for (let e: Element | null = el; e; e = e.parentElement) if (['fixed', 'sticky'].includes(getComputedStyle(e).position)) return true
      return false
    }
    const items: { el: Element; rects: DOMRect[] }[] = []
    const walker = document.createTreeWalker(document.querySelector('#root') ?? document.body, NodeFilter.SHOW_TEXT)
    const byEl = new Map<Element, DOMRect[]>()
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!n.textContent?.trim()) continue
      const el = n.parentElement!
      if (hidden(el) || floating(el)) continue
      const range = document.createRange()
      range.selectNodeContents(n)
      const rects = [...range.getClientRects()].filter((r) => r.width > 1 && r.height > 1)
      if (rects.length) byEl.set(el, [...(byEl.get(el) ?? []), ...rects])
    }
    for (const [el, rects] of byEl) items.push({ el, rects })
    // Chữ đè chữ: hai khối chữ khác nhau (không lồng nhau) có hộp chữ chồng lên nhau
    for (let i = 0; i < items.length; i++)
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i], b = items[j]
        if (a.el.contains(b.el) || b.el.contains(a.el)) continue
        const hit = a.rects.some((r) => b.rects.some((q) => Math.min(r.right, q.right) - Math.max(r.left, q.left) > 3 && Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top) > 3))
        if (hit) problems.push(`chữ đè: ${name(a.el)} ↔ ${name(b.el)}`)
      }
    // Chữ bị cắt: khung ẩn phần tràn mà chữ dài hơn khung
    for (const { el } of items) {
      for (let e: Element | null = el; e && e !== document.body; e = e.parentElement) {
        const s = getComputedStyle(e)
        const clipX = ['hidden', 'clip'].includes(s.overflowX), clipY = ['hidden', 'clip'].includes(s.overflowY)
        if (!clipX && !clipY) continue
        const h = e as HTMLElement
        if ((clipX && h.scrollWidth > h.clientWidth + 2) || (clipY && h.scrollHeight > h.clientHeight + 2) || s.textOverflow === 'ellipsis' || s.webkitLineClamp !== 'none') {
          // Chỉ tính khi chính chữ này nằm ngoài khung
          const box = h.getBoundingClientRect()
          const r = byEl.get(el)!
          if (r.some((q) => q.right > box.right + 1 || q.left < box.left - 1 || q.bottom > box.bottom + 1 || q.top < box.top - 1) || (s.textOverflow === 'ellipsis' && h.scrollWidth > h.clientWidth + 1))
            problems.push(`chữ bị cắt: ${name(el)} trong ${name(e)}`)
        }
        break
      }
    }
    return [...new Set(problems)]
  })
}

for (const theme of THEMES)
  for (const width of WIDTHS)
    test(`${theme} ${width}px: không cuộn ngang, không chữ đè, không chữ bị cắt`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: width < 700 ? 800 : width < 1100 ? 1024 : 900 }, colorScheme: theme, hasTouch: width < 1400 })
      await ctx.addInitScript((mode) => {
        if (sessionStorage.getItem('seeded')) return
        localStorage.setItem('holabao.guest', '1'); localStorage.setItem('holabao.theme', mode); localStorage.setItem('holabao.lang', mode === 'dark' ? 'en' : 'vi')
        localStorage.setItem('holabao.study', 'es'); sessionStorage.setItem('seeded', '1')
      }, theme)
      const page = await ctx.newPage()
      await page.goto('/', { waitUntil: 'networkidle' })
      await page.evaluate(async () => {
        // @ts-expect-error: nạp mô-đun của app qua máy chủ dev
        const { finishSkill } = await import('/src/lib/db.ts')
        for (const id of ['es.sounds', 'zh.pinyin', 'zh.hanzi']) await finishSkill(id, 'intro')
      })
      const found: string[] = []
      for (const [name, path] of PAGES) {
        await page.goto(path, { waitUntil: 'networkidle' })
        await page.locator('h1').first().waitFor()
        await page.waitForTimeout(150)
        for (const p of await layoutProblems(page)) found.push(`${name}: ${p}`)
        if (SHOTS) {
          mkdirSync(`redesign-shots/responsive/${width}`, { recursive: true })
          await page.screenshot({ path: `redesign-shots/responsive/${width}/${theme}-${name}.png`, fullPage: true })
        }
      }
      await ctx.close()
      mkdirSync('test-results', { recursive: true })
      writeFileSync(`test-results/responsive-${theme}-${width}.json`, JSON.stringify(found, null, 1))
      expect(found, found.join('\n')).toEqual([])
    })

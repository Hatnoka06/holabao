import { expect, test } from '@playwright/test'

// Bong bóng thoại của Bao & Churro không được để lộ chữ trên phông (bảng "你好！/¡Hola!" ở lớp học):
// ép câu dài nhất trong coupleScript + coupleLore vào bong bóng, rồi kiểm tra chữ trên bảng nào còn hiện thì không bị bong bóng chạm.
for (const width of [360, 1180, 1366, 1440])
  for (const lang of ['vi', 'en'] as const)
    test(`bong bóng câu dài nhất ở ${width}px (${lang}) không chạm chữ trên bảng`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } })
      await ctx.addInitScript((lang) => {
        localStorage.setItem('holabao.guest', '1')
        localStorage.setItem('holabao.lang', lang)
        localStorage.setItem('holabao.study', 'es')
        localStorage.setItem('holabao.wardrobe', JSON.stringify({ stage: 'classroom' }))
      }, lang)
      const page = await ctx.newPage()
      await page.goto('/', { waitUntil: 'networkidle' })
      const longest = await page.evaluate(async (lang) => {
        // @ts-expect-error: nạp mô-đun của app qua máy chủ dev
        const script = await import('/src/lib/coupleScript.ts')
        // @ts-expect-error: như trên
        const lore = await import('/src/lib/coupleLore.ts')
        const lines: string[] = []
        const seen = new Set<unknown>()
        const walk = (x: unknown) => {
          if (!x || typeof x !== 'object' || seen.has(x)) return
          seen.add(x)
          const o = x as Record<string, unknown>
          if ('say' in o && o.line && typeof o.line === 'object') lines.push((o.line as Record<string, string>)[lang])
          for (const v of Object.values(o)) walk(v)
        }
        for (const mod of [script, lore])
          for (const v of Object.values(mod as Record<string, unknown>)) {
            walk(v)
            if (typeof v === 'function') for (const args of [[], ['es'], ['zh']]) try { walk((v as (...a: unknown[]) => unknown)(...args)) } catch { /* hàm cần tham số khác */ }
          }
        return lines.sort((a, b) => b.length - a.length)[0]
      }, lang)
      expect(longest.length).toBeGreaterThan(50)

      const stage = page.locator('.couple[data-stage="classroom"]')
      await stage.locator('.bubble').first().waitFor({ timeout: 20_000 })
      const touched: string[] = []
      // Theo dõi vài giây khi hai đứa đi lại: bong bóng nào đang hiện cũng mang câu dài nhất
      for (let i = 0; i < 10; i++) {
        const hits = await stage.evaluate(async (el, line) => {
          for (const b of el.querySelectorAll('.bubble')) b.textContent = line
          await new Promise((r) => setTimeout(r, 300))
          const marks = [...el.querySelectorAll('svg.backdrop text')]
            .filter((t) => getComputedStyle(t).opacity !== '0')
            .map((t) => ({ text: t.textContent, r: t.getBoundingClientRect() }))
          const found: string[] = []
          for (const b of el.querySelectorAll('.bubble')) {
            const r = b.getBoundingClientRect()
            for (const m of marks) if (r.left < m.r.right && r.right > m.r.left && r.top < m.r.bottom && r.bottom > m.r.top) found.push(`${m.text} bị bong bóng ${(b as HTMLElement).dataset.who} chạm`)
          }
          return found
        }, longest)
        touched.push(...hits)
        await page.waitForTimeout(400)
      }
      await ctx.close()
      expect(touched, touched.join('\n')).toEqual([])
    })

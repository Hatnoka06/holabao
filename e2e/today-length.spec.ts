import { expect, test } from '@playwright/test'

// iPad ngang (1180 × 820): trang Hôm nay không dài quá 1,8 màn hình, cả người mới lẫn người đã mở Unit
for (const lang of ['vi', 'en'] as const)
  for (const opened of [false, true])
    test(`Hôm nay ở 1180px (${lang}, ${opened ? 'đã mở Unit' : 'người mới'}) ≤ 1,8 màn hình`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: 1180, height: 820 } })
      await ctx.addInitScript((lang) => {
        localStorage.setItem('holabao.guest', '1')
        localStorage.setItem('holabao.lang', lang)
        localStorage.setItem('holabao.study', 'es')
      }, lang)
      const page = await ctx.newPage()
      await page.goto('/', { waitUntil: 'networkidle' })
      if (opened) {
        await page.evaluate(async () => {
          // @ts-expect-error: nạp mô-đun của app qua máy chủ dev
          const { finishSkill } = await import('/src/lib/db.ts')
          for (const id of ['how', 'es.sounds']) await finishSkill(id, 'intro')
        })
        await page.reload({ waitUntil: 'networkidle' })
      }
      await page.locator('h1').first().waitFor()
      await page.waitForTimeout(300)
      const height = await page.evaluate(() => document.documentElement.scrollHeight)
      await ctx.close()
      expect(height).toBeLessThanOrEqual(820 * 1.8)
    })

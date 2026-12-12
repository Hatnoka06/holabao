import type { Lang } from '../i18n'

/**
 * Nghĩa hiển thị theo ngôn ngữ của app. Chỉ khi người học bật cả hai (vi và en)
 * thì thêm nghĩa còn lại, ngôn ngữ app đứng trước.
 */
export function bilingual(lang: Lang, show: { vi: boolean; en: boolean }, text: { vi: string; en: string }): string {
  const primary = text[lang]
  const other = lang === 'en' ? text.vi : text.en
  return show.vi && show.en && other && other !== primary ? `${primary} · ${other}` : primary
}

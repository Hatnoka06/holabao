import { read, write } from '../storage'

export type VoiceLang = 'es-ES' | 'zh-CN'
export const RATES = [1.25, 1, 0.75, 0.5] as const
/** Độ cao giọng: cao (dễ thương), vừa, trầm */
export const PITCHES = [1.3, 1, 0.8] as const

const score = (name: string) =>
  /natural|online/i.test(name) ? 4 : /^google/i.test(name) ? 3 : /enhanced|premium/i.test(name) ? 2 : /m[oó]nica|tingting/i.test(name) ? 1 : 0

const norm = (lang: string) => lang.replace('_', '-').toLowerCase()
// Cùng thứ tiếng nhưng khác vùng (es-MX, zh-TW…) vẫn dùng được; đúng vùng chuẩn xếp trước
const family = (lang: VoiceLang) => (lang === 'es-ES' ? /^es(-|$)/ : /^(zh|cmn)(-|$)/)

export function voicesFor(voices: SpeechSynthesisVoice[], lang: VoiceLang) {
  return voices
    .filter((v) => family(lang).test(norm(v.lang)) && !/yue|hk/.test(norm(v.lang)))
    .sort((a, b) => Number(norm(b.lang) === norm(lang)) - Number(norm(a.lang) === norm(lang)) || score(b.name) - score(a.name))
}

/** Tên vùng của giọng để dễ chọn: Tây Ban Nha, Mexico, Đài Loan… */
export const REGIONS: Record<string, { vi: string; en: string }> = {
  'es-es': { vi: 'Tây Ban Nha', en: 'Spain' }, 'es-mx': { vi: 'Mexico', en: 'Mexico' }, 'es-us': { vi: 'Mỹ', en: 'US' },
  'es-ar': { vi: 'Argentina', en: 'Argentina' }, 'es-co': { vi: 'Colombia', en: 'Colombia' }, 'es-cl': { vi: 'Chile', en: 'Chile' },
  'zh-cn': { vi: 'Phổ thông', en: 'Mandarin' }, 'zh-tw': { vi: 'Đài Loan', en: 'Taiwan' }, 'cmn-cn': { vi: 'Phổ thông', en: 'Mandarin' },
}
export const regionOf = (v: SpeechSynthesisVoice, ui: 'vi' | 'en') => REGIONS[norm(v.lang)]?.[ui] ?? v.lang

export function pickVoice(voices: SpeechSynthesisVoice[], lang: VoiceLang, saved?: string | null) {
  const list = voicesFor(voices, lang)
  return list.find((v) => v.voiceURI === saved) ?? list[0]
}

export const voiceKey = (lang: VoiceLang) => `holabao.voice.${lang}`
export const setVoice = (lang: VoiceLang, uri: string) => write(voiceKey(lang), uri)

// Nút vừa bấm: khi đọc, nút đó sáng viền để người học biết từ nào đang phát
let pressed: HTMLElement | null = null
if (typeof document !== 'undefined') {
  const pick = (el: EventTarget | null) => (el instanceof Element ? el.closest<HTMLElement>('button, a, [role="button"]') : null)
  document.addEventListener('pointerdown', (e) => (pressed = pick(e.target)), true)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') pressed = pick(document.activeElement)
  }, true)
}

function clearSpeaking() {
  for (const el of document.querySelectorAll<HTMLElement>('[data-speaking]')) delete el.dataset.speaking
}

/** Trả về false nếu thiết bị không có giọng phù hợp, để giao diện báo rõ */
export function speak(text: string, lang: VoiceLang, rate?: number): boolean {
  if (!('speechSynthesis' in globalThis)) return false
  const voices = speechSynthesis.getVoices()
  const voice = pickVoice(voices, lang, read(voiceKey(lang)))
  // Một số trình duyệt nạp danh sách giọng chậm: cứ đọc theo lang
  if (!voice && voices.length > 0) return false
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = voice?.lang ?? lang
  if (voice) utterance.voice = voice
  utterance.rate = rate ?? (Number(read('holabao.rate')) || 1)
  utterance.pitch = Number(read('holabao.pitch')) || 1
  speechSynthesis.cancel()
  clearSpeaking()
  const el = pressed
  pressed = null
  if (el) {
    el.dataset.speaking = ''
    // Có trình duyệt không báo onend: tự tắt sau một lúc
    const timer = setTimeout(() => delete el.dataset.speaking, 1500 + text.length * 250)
    utterance.onend = utterance.onerror = () => {
      clearTimeout(timer)
      delete el.dataset.speaking
    }
  }
  speechSynthesis.speak(utterance)
  return true
}

import { read, write } from '../storage'

export type VoiceLang = 'es-ES' | 'zh-CN'
export const RATES = [1, 0.75, 0.5] as const

const score = (name: string) =>
  /natural|online/i.test(name) ? 4 : /^google/i.test(name) ? 3 : /enhanced|premium/i.test(name) ? 2 : /m[oó]nica|tingting/i.test(name) ? 1 : 0

export function voicesFor(voices: SpeechSynthesisVoice[], lang: VoiceLang) {
  return voices
    .filter((v) => v.lang.replace('_', '-').toLowerCase() === lang.toLowerCase())
    .sort((a, b) => score(b.name) - score(a.name))
}

export function pickVoice(voices: SpeechSynthesisVoice[], lang: VoiceLang, saved?: string | null) {
  const list = voicesFor(voices, lang)
  return list.find((v) => v.voiceURI === saved) ?? list[0]
}

export const voiceKey = (lang: VoiceLang) => `holabao.voice.${lang}`
export const setVoice = (lang: VoiceLang, uri: string) => write(voiceKey(lang), uri)

/** Trả về false nếu thiết bị không có giọng phù hợp, để giao diện báo rõ */
export function speak(text: string, lang: VoiceLang): boolean {
  if (!('speechSynthesis' in globalThis)) return false
  const voices = speechSynthesis.getVoices()
  const voice = pickVoice(voices, lang, read(voiceKey(lang)))
  // Một số trình duyệt nạp danh sách giọng chậm: cứ đọc theo lang
  if (!voice && voices.length > 0) return false
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = lang
  if (voice) utterance.voice = voice
  utterance.rate = Number(read('holabao.rate')) || 1
  speechSynthesis.cancel()
  speechSynthesis.speak(utterance)
  return true
}

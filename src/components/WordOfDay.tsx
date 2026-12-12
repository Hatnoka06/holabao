import { bilingual } from '../lib/bilingual'
import type { Entry } from '../content'
import type { Key } from '../i18n'
import { useSettings } from '../settings'
import { Mascot } from './Art'
import Pinyin from './Pinyin'
import Speak from './Speak'
import { EsPron, GenderNote, htmlLang, useMeaning } from './WordCard'

/** Mỗi ngày một từ (đổi lúc nửa đêm), lấy từ Unit đang học, nghe được và có câu ví dụ */
export function pickWordOfDay(words: Entry[], now = new Date()): Entry | undefined {
  if (!words.length) return undefined
  const seed = Math.floor((now.getTime() - now.getTimezoneOffset() * 60_000) / 864e5)
  return words[(seed * 7919) % words.length]
}

export default function WordOfDay({ entry }: { entry: Entry }) {
  const { t, show, lang } = useSettings()
  const meaning = useMeaning()
  const ex = entry.word.examples[0]
  return (
    <section className="rise flex flex-col gap-3 rounded-card border border-line bg-card p-5" aria-labelledby="wod-title">
      <div className="flex items-center justify-between gap-3">
        <h2 id="wod-title" className="text-xl font-semibold">{t('wordOfDay')}</h2>
        <span className="flex items-center gap-1.5">
          <span className="rounded-full border-2 border-line px-2.5 py-0.5 text-xs font-bold">{t(`pos_${entry.word.pos}` as Key)}</span>
          <span className={`rounded-full px-3 py-1 text-xs font-bold text-on-accent ${entry.lang === 'es' ? 'bg-spanish' : 'bg-chinese'}`}>{entry.levelLabel}</span>
        </span>
      </div>
      <div className="flex items-center gap-4">
        <Mascot lang={entry.lang} mood="wink" size={56} />
        <div className="flex min-w-0 flex-1 flex-col">
          <span lang={htmlLang(entry.lang)} className={`text-3xl font-extrabold ${entry.lang === 'zh' ? 'hanzi' : ''}`}>{entry.display}</span>
          {'pinyin' in entry.word && show.pinyin && <Pinyin text={entry.word.pinyin} />}
          {entry.lang === 'es' && show.esPron && <EsPron text={entry.display} small />}
          <span className="font-bold">{meaning(entry)}</span>
        </div>
        <Speak text={entry.display} lang={entry.lang} />
      </div>
      {'word' in entry.word && entry.word.pos === 'noun' && <GenderNote word={entry.word} compact />}
      {ex && (
        <p className="rounded-2xl bg-accent/10 px-4 py-3 text-base">
          <span lang={htmlLang(entry.lang)} className="font-bold">{ex.text}</span>
          {'pinyin' in ex && ex.pinyin && show.pinyin && <span className="block"><Pinyin text={String(ex.pinyin)} /></span>}
          <span className="block text-text-muted">{bilingual(lang, show, ex)}</span>
        </p>
      )}
    </section>
  )
}

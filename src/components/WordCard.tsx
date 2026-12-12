import { twin, type Entry } from '../content'
import { useSettings } from '../settings'
import { Mascot } from './Art'
import { esReading } from '../lib/esPron'
import { bilingual } from '../lib/bilingual'
import { genderInfo } from '../lib/gender'
import Pinyin from './Pinyin'
import Speak from './Speak'

export function useMeaning() {
  const { show, lang } = useSettings()
  return (entry: Entry) => bilingual(lang, show, entry.word)
}

export const htmlLang = (lang: 'es' | 'zh') => (lang === 'es' ? 'es' : 'zh-CN')

export function Term({ entry, small }: { entry: Entry; small?: boolean }) {
  const size = small ? 'text-2xl' : entry.lang === 'zh' ? 'text-6xl lg:text-7xl' : 'text-4xl lg:text-5xl'
  return (
    <span lang={htmlLang(entry.lang)} className={`font-extrabold ${size} ${entry.lang === 'zh' && !small ? 'hanzi' : ''}`}>
      {entry.display}
    </span>
  )
}

/** Phiên âm cách đọc tiếng TBN, âm tiết nhấn viết hoa. Viết theo cách người Việt đọc, nên chỉ hiện khi giao diện là tiếng Việt */
export function EsPron({ text, small }: { text: string; small?: boolean }) {
  const { t, lang } = useSettings()
  if (lang !== 'vi') return null
  return (
    <span className={small ? 'text-sm text-text-muted' : 'text-lg text-text-muted'}>
      {!small && <>{t('esPronLabel')}: </>}
      <span className="font-bold">[{esReading(text)}]</span>
    </span>
  )
}

/** Thì đầu tiên (presente) hiện sẵn; các thì quá khứ (từ A2) bấm mới mở để thẻ không quá dài */
function Conjugation({ tenses }: { tenses: Record<string, string[]> }) {
  const [[, first], ...more] = Object.entries(tenses)
  return (
    <div className="flex flex-col items-center gap-2">
      <Forms forms={first} />
      {more.map(([name, forms]) => (
        <details key={name} className="text-center">
          <summary className="min-h-11 cursor-pointer content-center font-bold" lang="es">{name}</summary>
          <Forms forms={forms} />
        </details>
      ))}
    </div>
  )
}

function Forms({ forms }: { forms: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 text-left" lang="es">
      {forms.map((form, i) => (
        <li key={i}>{['yo', 'tú', 'él', 'nosotros', 'vosotros', 'ellos'][i]}: <b>{form}</b></li>
      ))}
    </ul>
  )
}

export default function WordCard({ entry }: { entry: Entry }) {
  const { show, t, lang } = useSettings()
  const meaning = useMeaning()
  const { word } = entry
  const other = show.twin ? twin(entry) : undefined
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <span className={`rounded-full px-3 py-1 text-sm font-bold text-on-accent ${entry.lang === 'es' ? 'bg-spanish' : 'bg-chinese'}`}>
        {entry.levelLabel}
      </span>
      <Term entry={entry} />
      {'pinyin' in word && show.pinyin && <p className="text-xl"><Pinyin text={word.pinyin} /></p>}
      {entry.lang === 'es' && show.esPron && <EsPron text={entry.display} />}
      <Speak text={entry.display} lang={entry.lang} />
      <p className="text-xl font-bold">{meaning(entry)}</p>
      {'word' in word && <GenderNote word={word} />}
      {'hanViet' in word && show.hanViet && <p data-vi-data>{t('hanViet')}: {word.hanViet}</p>}
      {'conjugation' in word && word.conjugation && <Conjugation tenses={word.conjugation} />}
      {word.examples.slice(0, 1).map((example) => (
        <div key={example.text} className="flex w-full flex-col items-center gap-1 rounded-2xl border-2 border-line p-3">
          <p lang={htmlLang(entry.lang)} className="text-lg">{example.text}</p>
          {'pinyin' in example && show.pinyin && <p><Pinyin text={String(example.pinyin)} /></p>}
          <p>{bilingual(lang, show, example)}</p>
          <Speak text={example.text} lang={entry.lang} />
        </div>
      ))}
      {show.bridge && word.bridge?.[lang] && (
        <p className="flex items-center gap-2 rounded-2xl bg-accent/15 p-3 text-left">
          <Mascot lang={entry.lang} mood="wink" size={48} />
          <span>{t('bridge')}: {word.bridge[lang]}</span>
        </p>
      )}
      {other && (
        <p>
          {t(other.lang === 'es' ? 'spanish' : 'chinese')}: <b lang={htmlLang(other.lang)}>{other.display}</b>
        </p>
      )}
      {word.needsReview && (
        <p className="flex items-center gap-2 text-base">
          <span className="size-2 rounded-full bg-accent" />
          {t('draft')}
        </p>
      )}
    </div>
  )
}

/** Giống đực/cái của danh từ: nhãn màu, số nhiều, vì sao, và ghi chú cho từ chỉ người hay el agua */
export function GenderNote({ word, compact }: { word: import('../content/schema').EsWord; compact?: boolean }) {
  const { t, lang } = useSettings()
  const info = genderInfo(word)
  if (!info) return null
  const male = info.gender === 'm'
  return (
    <div className={`flex w-full flex-col gap-1 rounded-2xl border-2 p-3 text-left ${male ? 'border-english/50 bg-english/10' : 'border-chinese/50 bg-chinese/10'}`}>
      <p className="flex flex-wrap items-center gap-2">
        <span className={`rounded-full border-2 px-3 py-0.5 text-sm font-bold ${male ? 'border-english bg-english/25' : 'border-chinese bg-chinese/25'}`}>{t(male ? 'masculine' : 'feminine')}</span>
        {info.exception && <span className="rounded-full border-2 border-wrong px-2 text-xs font-bold">{t('exception')}</span>}
        <span className="text-sm">{t('plural')}: <b lang="es">{info.plural}</b></span>
      </p>
      {!compact && <p className="text-base">{info.reason[lang]}</p>}
      {!compact && info.extra && <p className="text-base">{info.extra[lang]}</p>}
    </div>
  )
}

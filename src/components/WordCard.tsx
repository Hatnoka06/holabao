import { twin, type Entry } from '../content'
import { useSettings } from '../settings'
import { Mascot } from './Art'
import { esReading } from '../lib/esPron'
import Pinyin from './Pinyin'
import Speak from './Speak'

export function useMeaning() {
  const { show } = useSettings()
  return (entry: Entry) => [show.vi && entry.word.vi, show.en && entry.word.en].filter(Boolean).join(' · ') || entry.word.vi
}

export const htmlLang = (lang: 'es' | 'zh') => (lang === 'es' ? 'es' : 'zh-CN')

export function Term({ entry, small }: { entry: Entry; small?: boolean }) {
  const size = small ? 'text-2xl' : entry.lang === 'zh' ? 'text-6xl' : 'text-4xl'
  return (
    <span lang={htmlLang(entry.lang)} className={`font-extrabold ${size} ${entry.lang === 'zh' && !small ? 'hanzi' : ''}`}>
      {entry.display}
    </span>
  )
}

/** Phiên âm cách đọc tiếng TBN, âm tiết nhấn viết hoa */
export function EsPron({ text, small }: { text: string; small?: boolean }) {
  const { t } = useSettings()
  return (
    <span className={small ? 'text-sm text-text-muted' : 'text-lg text-text-muted'}>
      {!small && <>{t('esPronLabel')}: </>}
      <span className="font-bold tracking-wide">[{esReading(text)}]</span>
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
      {'hanViet' in word && show.hanViet && <p>Hán Việt: {word.hanViet}</p>}
      {'conjugation' in word && word.conjugation && <Conjugation tenses={word.conjugation} />}
      {word.examples.slice(0, 1).map((example) => (
        <div key={example.text} className="flex w-full flex-col items-center gap-1 rounded-2xl border-2 border-line p-3">
          <p lang={htmlLang(entry.lang)} className="text-lg">{example.text}</p>
          {'pinyin' in example && show.pinyin && <p><Pinyin text={String(example.pinyin)} /></p>}
          <p>{show.en && !show.vi ? example.en : example.vi}</p>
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
        <p className="flex items-center gap-2 text-sm">
          <span className="size-2 rounded-full bg-accent" />
          {t('draft')}
        </p>
      )}
    </div>
  )
}

import { Mascot } from '../components/Art'
import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useRef, useState } from 'react'
import { Scene } from '../components/Art'
import Couple, { WordActs } from '../components/Couple'
import { favoriteScene } from '../lib/coupleScript'
import { outline } from '../components/button'
import { Empty, Page } from '../components/Page'
import Pinyin from '../components/Pinyin'
import WordCard, { EsPron, htmlLang, useMeaning } from '../components/WordCard'
import { entries, type Entry } from '../content'
import { db, toggleFavorite } from '../lib/db'
import { fold } from '../lib/text'
import { useSettings } from '../settings'

const haystack = entries.map((entry) => {
  const { word } = entry
  const extra = 'pinyin' in word ? [word.pinyin, word.pinyin.replace(/\s/g, ''), word.hanViet] : []
  return { entry, text: fold([entry.display, word.vi, word.en, ...extra].join(' | ')) }
})
const POS = [...new Set(entries.map((e) => e.word.pos))]
const select = 'min-h-12 w-full min-w-0 rounded-2xl border-2 border-line bg-card px-3 font-bold'

export default function Dictionary() {
  const { t, show, study } = useSettings()
  const meaning = useMeaning()
  const [query, setQuery] = useState('')
  const [lang, setLang] = useState('')
  const [pos, setPos] = useState('')
  const [status, setStatus] = useState('')
  const [limit, setLimit] = useState(60)
  const learned = useLiveQuery(async () => new Set((await db.reviewStates.toArray()).map((s) => s.wordId)))
  const favorites = useLiveQuery(async () => new Set((await db.favorites.toArray()).map((f) => f.wordId)))
  const needle = fold(query.trim())
  const matched = haystack.filter(
    ({ entry, text }) =>
      text.includes(needle) &&
      (!lang || entry.lang === lang) &&
      (!pos || entry.word.pos === pos) &&
      (!status ||
        (status === 'favorite' ? favorites?.has(entry.id) : status === 'learned' ? learned?.has(entry.id) : !learned?.has(entry.id))),
  )
  return (
    <Page task title={t('dictionary')} aside={<Mascot lang={study} mood="thinking" size={56} />}>
      <input type="search" aria-label={t('search')} placeholder={t('search')} value={query} onChange={(e) => setQuery(e.target.value)} className="min-h-12 rounded-2xl border-2 border-line bg-card px-4" />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 [&>*:last-child]:col-span-2 sm:[&>*:last-child]:col-span-1">
        <select aria-label={t('allLanguages')} value={lang} onChange={(e) => setLang(e.target.value)} className={select}>
          <option value="">{t('allLanguages')}</option>
          <option value="zh">{t('chinese')}</option>
          <option value="es">{t('spanish')}</option>
        </select>
        <select aria-label={t('allTypes')} value={pos} onChange={(e) => setPos(e.target.value)} className={select}>
          <option value="">{t('allTypes')}</option>
          {POS.map((p) => (
            <option key={p} value={p}>{t(`pos_${p}`)}</option>
          ))}
        </select>
        <select aria-label={t('allStatus')} value={status} onChange={(e) => setStatus(e.target.value)} className={select}>
          <option value="">{t('allStatus')}</option>
          <option value="learned">{t('filterLearned')}</option>
          <option value="new">{t('filterNew')}</option>
          <option value="favorite">{t('filterFavorite')}</option>
        </select>
      </div>
      <p className="text-base text-text-muted" aria-live="polite">{matched.length} {t('results')}</p>
      {matched.length === 0 && <Empty art={<Scene name="read-together" size={240} />} text={t('noResult')} />}
      {matched.length > 0 && (
        <ul className="rise overflow-hidden rounded-card border border-line bg-card">
          {matched.slice(0, limit).map(({ entry }) => (
            <li key={entry.id} className="border-b border-line last:border-b-0">
              <details className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-2 hover:bg-accent/5 [&::-webkit-details-marker]:hidden">
                  <span className={`size-2.5 shrink-0 rounded-full ${entry.lang === 'es' ? 'bg-spanish' : 'bg-chinese'}`} />
                  <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2">
                    <b className="text-lg" lang={htmlLang(entry.lang)}>{entry.display}</b>
                    {'pinyin' in entry.word && <Pinyin text={entry.word.pinyin} />}
                    {entry.lang === 'es' && show.esPron && <EsPron text={entry.display} small />}
                    <span className="text-text-muted">{meaning(entry)}</span>
                  </span>
                  {favorites?.has(entry.id) && <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-accent" fill="currentColor" role="img" aria-label={t('filterFavorite')}><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" /></svg>}
                  <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-text-muted transition-transform group-open:rotate-90" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                </summary>
                <div className="px-4 pb-4">
                  <WordCard entry={entry} />
                  <OpenActs entry={entry} />
                  <Favorite entry={entry} on={!!favorites?.has(entry.id)} />
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
      {matched.length > limit && (
        <button type="button" className={outline} onClick={() => setLimit(limit + 60)}>{t('showMore')} ({matched.length - limit})</button>
      )}
    </Page>
  )
}

function Favorite({ entry, on }: { entry: Entry; on: boolean }) {
  const { t } = useSettings()
  const [justAdded, setJustAdded] = useState(false)
  return (
    <div className="mt-3 flex items-center justify-center gap-3">
      <button type="button" aria-pressed={on} className={`${outline} ${on ? 'selected' : ''}`} onClick={() => void toggleFavorite(entry.id).then(setJustAdded)}>
        {t(on ? 'removeFavorite' : 'addFavorite')}
      </button>
      {on && justAdded && <div className="w-full"><Couple size={56} scene={favoriteScene(entry.display)} /></div>}
    </div>
  )
}

/** Chỉ diễn khi mục từ đang mở (danh sách có hàng trăm mục) */
function OpenActs({ entry }: { entry: Entry }) {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const details = ref.current?.closest('details')
    if (!details) return
    const sync = () => setOpen(details.open)
    details.addEventListener('toggle', sync)
    return () => details.removeEventListener('toggle', sync)
  }, [])
  return <div ref={ref}>{open && <WordActs word={{ vi: entry.word.vi, en: entry.word.en, display: entry.display }} />}</div>
}

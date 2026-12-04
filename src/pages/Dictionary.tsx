import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Mascot, Scene } from '../components/Art'
import { outline } from '../components/button'
import { Card, Empty, Page } from '../components/Page'
import Pinyin from '../components/Pinyin'
import WordCard, { htmlLang, useMeaning } from '../components/WordCard'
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
  const { t } = useSettings()
  const meaning = useMeaning()
  const [query, setQuery] = useState('')
  const [lang, setLang] = useState('')
  const [pos, setPos] = useState('')
  const [status, setStatus] = useState('')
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
    <Page title={t('dictionary')}>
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
      <p className="text-sm text-text-muted" aria-live="polite">{matched.length} {t('results')}</p>
      {matched.length === 0 && <Empty art={<Scene name="read-together" size={240} />} text={t('noResult')} />}
      <ul className="flex flex-col gap-2">
        {matched.slice(0, 60).map(({ entry }) => (
          <li key={entry.id}>
            <Card>
              <details>
                <summary className="flex min-h-11 cursor-pointer flex-wrap items-center gap-2">
                  <span className={`size-3 rounded-full ${entry.lang === 'es' ? 'bg-spanish' : 'bg-chinese'}`} />
                  <b className="text-xl" lang={htmlLang(entry.lang)}>{entry.display}</b>
                  {'pinyin' in entry.word && <Pinyin text={entry.word.pinyin} />}
                  <span>{meaning(entry)}</span>
                </summary>
                <WordCard entry={entry} />
                <Favorite entry={entry} on={!!favorites?.has(entry.id)} />
              </details>
            </Card>
          </li>
        ))}
      </ul>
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
      {on && justAdded && <span className="pop"><Mascot lang={entry.lang} mood="love" size={56} /></span>}
    </div>
  )
}

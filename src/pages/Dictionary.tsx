import { useState } from 'react'
import { Scene } from '../components/Art'
import { Card, Empty, Page } from '../components/Page'
import WordCard, { htmlLang, useMeaning } from '../components/WordCard'
import Pinyin from '../components/Pinyin'
import { entries } from '../content'
import { fold } from '../lib/text'
import { useSettings } from '../settings'

const haystack = entries.map((entry) => {
  const { word } = entry
  const extra = 'pinyin' in word ? [word.pinyin, word.pinyin.replace(/\s/g, ''), word.hanViet] : []
  return { entry, text: fold([entry.display, word.vi, word.en, ...extra].join(' | ')) }
})

export default function Dictionary() {
  const { t } = useSettings()
  const meaning = useMeaning()
  const [query, setQuery] = useState('')
  const needle = fold(query.trim())
  const found = haystack.filter((h) => h.text.includes(needle)).slice(0, 60)
  return (
    <Page title={t('dictionary')}>
      <input type="search" aria-label={t('search')} placeholder={t('search')} value={query} onChange={(e) => setQuery(e.target.value)} className="min-h-12 rounded-2xl border-2 border-line bg-card px-4" />
      {found.length === 0 && <Empty art={<Scene name="read-together" size={240} />} text={t('noResult')} />}
      <ul className="flex flex-col gap-2">
        {found.map(({ entry }) => (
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
              </details>
            </Card>
          </li>
        ))}
      </ul>
    </Page>
  )
}

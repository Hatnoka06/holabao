import { Link } from 'react-router'
import { Card, Page } from '../components/Page'
import { units } from '../content'
import { useSettings } from '../settings'

export default function Path() {
  const { t, lang } = useSettings()
  const tracks = [
    { title: t('spanish'), color: 'bg-es', lang: 'es', steps: [t('howToLearn'), 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] },
    {
      title: t('chinese'),
      color: 'bg-zh',
      lang: 'zh',
      steps: [t('howToLearn'), t('pinyinIntro'), t('hanziIntro'), 'HSK 1', 'HSK 2', 'HSK 3', 'HSK 4', 'HSK 5', 'HSK 6'],
    },
  ]
  return (
    <Page title={t('path')}>
      <div className="grid gap-4 sm:grid-cols-2">
        {tracks.map((track) => (
          <Card key={track.title}>
            <h2 className="text-xl font-extrabold">{track.title}</h2>
            <ul className="my-3 flex flex-col gap-2">
              {units.filter((u) => u.lang === track.lang).map((unit) => (
                <li key={unit.id}>
                  <Link to={`/lesson/${unit.id}`} className={`flex min-h-12 items-center rounded-2xl px-4 py-2 font-bold text-ink-on-color ${track.color}`}>
                    {unit.lang === 'es' ? unit.level : `HSK ${unit.level}`} · {t('unit')} {unit.unit}: {unit.title[lang]} ({unit.words.length} {t('words')})
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mb-4 text-sm">{t('draft')}</p>
            <ol className="flex flex-col gap-3">
              {track.steps.map((step, index) => (
                // So le trái phải để tạo dáng con đường
                <li key={step} className={`flex items-center gap-3 ${['', 'ml-6', 'ml-10', 'ml-6'][index % 4]}`}>
                  <span className={`flex size-11 shrink-0 items-center justify-center rounded-full font-extrabold text-ink-on-color ${track.color}`}>
                    {index + 1}
                  </span>
                  <span className="font-bold">{step}</span>
                </li>
              ))}
            </ol>
          </Card>
        ))}
      </div>
    </Page>
  )
}

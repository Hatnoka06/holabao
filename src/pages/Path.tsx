import { Card, Page } from '../components/Page'
import { useSettings } from '../settings'

export default function Path() {
  const { t } = useSettings()
  const tracks = [
    { title: t('spanish'), color: 'bg-es', steps: [t('howToLearn'), 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] },
    {
      title: t('chinese'),
      color: 'bg-zh',
      steps: [t('howToLearn'), t('pinyinIntro'), t('hanziIntro'), 'HSK 1', 'HSK 2', 'HSK 3', 'HSK 4', 'HSK 5', 'HSK 6'],
    },
  ]
  return (
    <Page title={t('path')}>
      <div className="grid gap-4 sm:grid-cols-2">
        {tracks.map((track) => (
          <Card key={track.title}>
            <h2 className="text-xl font-extrabold">{track.title}</h2>
            <p className="mb-4">{t('comingContent')}</p>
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

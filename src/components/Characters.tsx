import { PROFILES } from '../lib/coupleLore'
import { useSettings } from '../settings'
import { Mascot } from './Art'

/** Hồ sơ Bao và Churro: quê, sinh nhật, tính cách, sở thích… */
export default function Characters() {
  const { t, lang } = useSettings()
  return (
    <section className="flex flex-col gap-4" aria-labelledby="characters-title">
      <h2 id="characters-title" className="text-xl font-extrabold">{t('characters')}</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {PROFILES.map((p) => (
          <article key={p.who} className={`flex flex-col gap-3 rounded-2xl p-4 text-[var(--c-text-light)] ${p.who === 'bao' ? 'bg-tint-pink' : 'bg-tint-butter'}`}>
            <div className="flex items-center gap-3">
              <Mascot lang={p.who === 'bao' ? 'zh' : 'es'} mood="hello" size={64} />
              <div>
                <p className="display text-2xl font-bold">{p.name}</p>
                <p className="text-base" lang={p.who === 'bao' ? 'zh-CN' : 'es'}>{p.native}</p>
              </div>
            </div>
            <dl className="grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-1.5 text-sm">
              {p.rows.map((r) => (
                <div key={r.label.vi} className="contents">
                  <dt className="font-bold">{r.label[lang]}</dt>
                  <dd>{r.value[lang]}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  )
}

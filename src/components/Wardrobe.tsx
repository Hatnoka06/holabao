import { useState } from 'react'
import { saveName, savedName } from '../lib/coupleLore'
import { BACKDROPS, lookSvg, pickLook, saveChoice, savedChoice, WARDROBE, type Choice, type Who } from '../lib/wardrobe'
import { useSettings } from '../settings'
import Art from './Art'
import Backdrop from './Backdrop'

/** Tủ đồ trong Hồ sơ: chọn đồ cho từng bạn và phông nền sân khấu; đồ mở dần theo số ngày học */
export default function Wardrobe({ days }: { days: number }) {
  const { t, lang } = useSettings()
  const [choice, setChoice] = useState<Choice>(savedChoice)
  const set = (change: Partial<Choice>) => {
    const next = { ...choice, ...change }
    setChoice(next)
    saveChoice(next)
  }
  const who: Who[] = ['bao', 'churro']
  const [name, setName] = useState(savedName)
  const tile = (on: boolean, locked = false) =>
    `flex min-h-11 flex-col items-center justify-center gap-1 rounded-2xl border-2 px-2 py-2 text-center text-xs font-bold ${on ? 'border-accent bg-accent/15' : 'border-line'} ${locked ? 'opacity-45' : ''}`

  return (
    <section className="flex flex-col gap-4" aria-labelledby="wardrobe-title">
      <div>
        <h2 id="wardrobe-title" className="text-xl font-extrabold">{t('wardrobe')}</h2>
        <p className="text-base text-text-muted">{t('wardrobeHelp')}</p>
      </div>
      <label className="flex flex-col gap-1">
        <span className="font-bold">{t('yourName')}</span>
        <input value={name} maxLength={20} autoComplete="nickname" className="min-h-11 rounded-2xl border-2 border-line bg-bg px-3"
          onChange={(e) => setName(e.target.value)} onBlur={() => saveName(name)} />
        <span className="text-xs text-text-muted">{t('yourNameHelp')}</span>
      </label>
      {who.map((w) => {
        const look = pickLook(w, { mood: 'happy', choice, days })
        return (
          <div key={w} className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <Art name={`mascots/${w}-happy`} size={64} wear={lookSvg(w, look, 'happy')} />
              <p className="display text-lg font-bold">{w === 'bao' ? 'Bao' : 'Churro'}</p>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5" role="radiogroup" aria-label={w === 'bao' ? 'Bao' : 'Churro'}>
              <button type="button" role="radio" aria-checked={choice[w] === 'auto'} className={tile(choice[w] === 'auto')} onClick={() => set({ [w]: 'auto' })}>
                {t('wardrobeAuto')}
              </button>
              {WARDROBE[w].map((item) => {
                const locked = item.days > days
                const on = choice[w] === item.id
                return (
                  <button key={item.id} type="button" role="radio" aria-checked={on} disabled={locked} className={tile(on, locked)}
                    onClick={() => set({ [w]: item.id })}>
                    <Art name={`mascots/${w}-hello`} size={52} wear={lookSvg(w, item.slot === 'hat' ? { hat: item.id } : { extra: item.id }, 'hello')} />
                    <span>{item.name[lang]}</span>
                    {locked && <span className="font-normal"><span className="num">{item.days}</span> {t('unlockDays')}</span>}
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}
      <div className="flex flex-col gap-2">
        <p className="display text-lg font-bold">{t('stage')}</p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5" role="radiogroup" aria-label={t('stage')}>
          <button type="button" role="radio" aria-checked={choice.stage === 'auto'} className={tile(choice.stage === 'auto')} onClick={() => set({ stage: 'auto' })}>
            {t('wardrobeAuto')}
          </button>
          {BACKDROPS.map((b) => (
            <button key={b.id} type="button" role="radio" aria-checked={choice.stage === b.id} className={tile(choice.stage === b.id)} onClick={() => set({ stage: b.id })}>
              <span className="relative block h-14 w-full overflow-hidden rounded-lg"><Backdrop kind={b.id} /></span>
              <span>{b.name[lang]}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

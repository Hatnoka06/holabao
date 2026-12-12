import { Link } from 'react-router'
import { units } from '../content'
import type { Unit } from '../content/schema'
import { useSettings } from '../settings'
import { Mascot } from './Art'
import { outline, primary } from './button'
import { Page } from './Page'

/** Unit chưa mở: chỉ đường tới bài kiểm tra của Unit trước */
export default function Locked({ unit }: { unit: Unit }) {
  const { t, lang } = useSettings()
  const own = units.filter((u) => u.lang === unit.lang)
  const before = own[own.indexOf(unit) - 1]
  return (
    <div data-study={unit.lang}>
      <Page title={t('unitLocked')}>
        <div className="flex flex-col items-center gap-3 rounded-card border border-line bg-card p-6 text-center">
          <Mascot lang={unit.lang} mood="shy" size={112} />
          <p className="text-lg font-extrabold">{t('unit')} {unit.unit}: {unit.title[lang]}</p>
          {before && <p className="max-w-md text-text-muted">{t('lockedHelp')}</p>}
          {before && <Link to={`/unit/${before.id}/test`} className={`${primary} w-full max-w-xs`}>{t('goToTest')}</Link>}
          {!before && unit.lang === 'zh' && (
            <>
              <p className="max-w-md font-bold">{t('introNeeded')}</p>
              {/* Hai bước theo thứ tự: bước 1 là nút chính, bước 2 là nút viền */}
              <Link to="/intro/pinyin" className={`${primary} w-full max-w-xs`}>1 · {t('pinyinIntro')}</Link>
              <Link to="/intro/hanzi" className={`${outline} w-full max-w-xs`}>2 · {t('hanziIntro')}</Link>
            </>
          )}
          <Link to="/path" className={`${outline} w-full max-w-xs`}>{t('path')}</Link>
        </div>
      </Page>
    </div>
  )
}

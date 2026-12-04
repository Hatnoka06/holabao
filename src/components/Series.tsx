import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { addStudyTime, finishSkill } from '../lib/db'
import { useSettings } from '../settings'
import { Mascot, Scene } from './Art'
import { outline, primary } from './button'
import { Card } from './Page'

type Props<T> = {
  unitId: string
  lang: 'es' | 'zh'
  skill: string
  items: T[]
  /** Nút Đóng về đâu */
  exit?: string
  /** Bài kiểm tra: tỷ lệ đúng tối thiểu để tính là xong */
  pass?: number
  /** answer(đúng?) báo kết quả; next() sang câu sau */
  children: (item: T, answer: (correct: boolean) => void, next: () => void) => ReactNode
}

/** Chuỗi câu luyện: thanh tiến độ, tính giờ học, màn kết quả */
export default function Series<T>({ unitId, lang, skill, items, exit = '/path', pass, children }: Props<T>) {
  const { t, goal } = useSettings()
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState({ right: 0, total: 0 })
  const since = useRef(Date.now())
  const finished = index >= items.length

  const passed = pass === undefined || (score.total > 0 && score.right / score.total >= pass)
  useEffect(() => {
    if (finished && passed) void finishSkill(unitId, skill)
  }, [finished])

  const next = () => {
    void addStudyTime(Math.min((Date.now() - since.current) / 1000, 60), goal)
    since.current = Date.now()
    setIndex((i) => i + 1)
  }
  const answer = (correct: boolean) => setScore((s) => ({ right: s.right + Number(correct), total: s.total + 1 }))

  if (finished)
    return (
      <Card>
        <div className="flex flex-col items-center gap-3 text-center">
          {!passed ? <Scene name="comfort" size={240} /> : score.total === 0 || score.right / score.total >= 0.9 ? <Scene name="celebrate-together" size={240} /> : <Mascot lang={lang} mood="celebrate" size={128} />}
          <p className="text-xl font-extrabold">{t(pass === undefined ? 'lessonDone' : passed ? 'testPassed' : 'testFailed')}</p>
          {score.total > 0 && <p className="num text-2xl font-bold">{score.right}/{score.total}</p>}
          <button type="button" className={outline} onClick={() => {
            setIndex(0)
            setScore({ right: 0, total: 0 })
          }}>{t('redo')}</button>
          <Link to="/" className={primary}>{t('backHome')}</Link>
        </div>
      </Card>
    )

  return (
    <>
      <div className="flex items-center gap-3">
        <div role="progressbar" aria-valuenow={index} aria-valuemin={0} aria-valuemax={items.length} className="h-3 flex-1 overflow-hidden rounded-full bg-line">
          <div className="h-full bg-accent transition-[width] duration-300" style={{ width: `${(100 * index) / items.length}%` }} />
        </div>
        <Link to={exit} className={outline}>{t('close')}</Link>
      </div>
      <Card key={index}>{children(items[index], answer, next)}</Card>
    </>
  )
}

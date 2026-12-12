import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router'
import { addStudyTime, finishSkill } from '../lib/db'
import { loadResume, useResumable } from '../lib/resume'
import { useSettings } from '../settings'
import Couple from './Couple'
import { LearnToolsButton, LearnToolsPanel, useLearnTools } from './LearnTools'
import { useKeepTop } from '../lib/useKeepTop'
import { doneScene } from '../lib/coupleScript'
import { outline, primary } from './button'
import { Card } from './Page'

type Props<T> = {
  unitId: string
  lang: 'es' | 'zh'
  skill: string
  /** Tạo bộ câu; `previous` là lượt trước để ra câu khác */
  make: (previous?: T[]) => T[]
  /** Khóa ghi nhớ chỗ đang làm; mặc định theo Unit và kỹ năng */
  save?: string
  /** Nút Đóng về đâu */
  exit?: string
  /** Đóng ngay tại trang (quay về bài giảng) thay vì sang trang khác */
  onClose?: () => void
  /** Bài kiểm tra: tỷ lệ đúng tối thiểu để tính là xong */
  pass?: number
  /** answer(đúng?) báo kết quả; next() sang câu sau */
  children: (item: T, answer: (correct: boolean) => void, next: () => void) => ReactNode
}

/** Chuỗi câu luyện: thanh tiến độ, tính giờ học, màn kết quả */
type Run<T> = { items: T[]; index: number; right: number; total: number; round?: number }

export const seriesKey = (unitId: string, skill: string) => `series.${unitId}.${skill}`

/** Đang làm dở câu thứ mấy (để nút ghi "Làm tiếp") */
export function seriesPlace(key: string) {
  const run = loadResume<Run<unknown>>(key)
  return run ? `${run.index + 1}/${run.items.length}` : undefined
}

export default function Series<T>({ unitId, lang, skill, make, save, exit = '/path', onClose, pass, children }: Props<T>) {
  const { t, goal } = useSettings()
  // Chỉ nhớ khi đã làm ít nhất một câu và chưa xong
  const [run, setRun] = useResumable<Run<T>>(
    save ?? seriesKey(unitId, skill),
    () => ({ items: make(), index: 0, right: 0, total: 0 }),
    (r) => r.index > 0 && r.index < r.items.length,
  )
  const { items, index } = run
  const score = { right: run.right, total: run.total }
  const since = useRef(Date.now())
  const finished = index >= items.length
  // Làm lại từ đầu: bộ câu mới, đáp án trộn lại
  const restart = () => {
    since.current = Date.now()
    setRun((r) => ({ items: make(r.items), index: 0, right: 0, total: 0, round: (r.round ?? 0) + 1 }))
  }

  const passed = pass === undefined || (score.total > 0 && score.right / score.total >= pass)
  useEffect(() => {
    if (finished && passed) void finishSkill(unitId, skill)
  }, [finished])

  const next = () => {
    void addStudyTime(Math.min((Date.now() - since.current) / 1000, 60), goal)
    since.current = Date.now()
    setRun((r) => ({ ...r, index: r.index + 1 }))
  }
  const answer = (correct: boolean) => setRun((r) => ({ ...r, right: r.right + Number(correct), total: r.total + 1 }))

  const tools = useLearnTools()
  const top = useKeepTop(index)

  if (finished)
    return (
      <Card>
        <div className="flex flex-col items-center gap-3 text-center">
          <Couple size={92} scene={doneScene(score.total ? score.right / score.total : 1, passed)} {...(pass !== undefined && passed ? { stage: 'party', situation: 'pass' } : { stage: 'auto' })} />
          <p className="text-2xl font-extrabold">{t(pass === undefined ? 'lessonDone' : passed ? 'testPassed' : 'testFailed')}</p>
          {score.total > 0 && <p className="num -mt-2 text-lg font-bold text-text-muted">{score.right}/{score.total}</p>}
          {score.total > 0 && (
            <div className="grid w-full max-w-xs grid-cols-2 gap-3">
              <p className="pop flex flex-col rounded-tile bg-correct/15 px-3 py-3">
                <b className="num font-display text-4xl text-correct">{score.right}</b>
                <span className="text-base text-text-muted">{t('rightCount')}</span>
              </p>
              <p className="pop flex flex-col rounded-tile bg-wrong/10 px-3 py-3 [animation-delay:60ms]">
                <b className="num font-display text-4xl">{score.total - score.right}</b>
                <span className="text-base text-text-muted">{t('wrongCount')}</span>
              </p>
            </div>
          )}
          <div className="flex w-full max-w-xs flex-col gap-2">
            <Link to="/" className={primary}>{t('backHome')}</Link>
            <button type="button" className={outline} onClick={restart}>{t('redo')}</button>
          </div>
        </div>
      </Card>
    )

  return (
    <>
      <div className="flex items-center gap-3">
        <div role="progressbar" aria-valuenow={index} aria-valuemin={0} aria-valuemax={items.length} className="h-4 flex-1 overflow-hidden rounded-full bg-line">
          {/* Luôn thấy một mẩu ở câu đầu; vệt sáng mảnh phía trên cho có khối */}
          <div className="h-full min-w-4 rounded-full bg-accent shadow-[inset_0_3px_0_rgb(255_255_255/0.3)] transition-[width] duration-300 ease-out" style={{ width: `${(100 * index) / items.length}%` }} />
        </div>
        <LearnToolsButton open={tools.open} onToggle={tools.toggle} />
        <button type="button" className={outline} onClick={restart}>{t('reset')}</button>
        {onClose ? (
          <button type="button" className={outline} onClick={onClose}>{t('close')}</button>
        ) : (
          <Link to={exit} className={outline}>{t('close')}</Link>
        )}
      </div>
      {tools.open && <LearnToolsPanel lang={lang} />}
      <div ref={top} className="scroll-mt-4" />
      <Card key={`${run.round ?? 0}-${index}`}>{children(items[index], answer, next)}</Card>
    </>
  )
}

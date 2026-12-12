import StepBar from './StepBar'
import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router'
import { addStudyTime, finishSkill } from '../lib/db'
import { loadResume, useResumable } from '../lib/resume'
import { useSettings } from '../settings'
import Couple from './Couple'
import { LearnToolsButton, LearnToolsPanel, useLearnTools } from './LearnTools'
import { useKeepTop } from '../lib/useKeepTop'
import { doneScene } from '../lib/coupleScript'
import { resultView } from '../lib/result'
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

  if (finished) {
    const view = resultView(score.right, score.total, pass)
    // Bài không có câu hỏi (chỉ đọc): chỉ báo xong bài
    const plain = score.total === 0 && pass === undefined
    const review = <Link to="/practice/quiz?mode=mistakes" className={view.tier === 'low' ? primary : outline}>{t('reviewMistakes')}</Link>
    return (
      <Card>
        <div data-tier={view.tier} className="flex flex-col items-center gap-3 text-center">
          <Couple size={92} scene={doneScene(score.total ? score.right / score.total : 1, passed)} {...(view.stage === 'party' || (pass !== undefined && passed) ? { stage: 'party', situation: 'pass' } : { stage: 'auto' })} />
          <p className="text-2xl font-extrabold lg:text-3xl">{t(plain ? 'lessonDone' : view.title)}</p>
          {score.total > 0 && <p className="num -mt-2 text-lg font-bold text-text-muted">{score.right}/{score.total}</p>}
          {score.total > 0 && (
            <div className="grid w-full max-w-xs grid-cols-2 gap-3">
              <p className="pop flex flex-col rounded-tile bg-correct/15 px-3 py-3">
                <b className="num font-display text-4xl lg:text-5xl text-correct">{score.right}</b>
                <span className="text-base text-text-muted">{t('rightCount')}</span>
              </p>
              <p className="pop flex flex-col rounded-tile bg-wrong/10 px-3 py-3 [animation-delay:60ms]">
                <b className="num font-display text-4xl lg:text-5xl">{score.total - score.right}</b>
                <span className="text-base text-text-muted">{t('wrongCount')}</span>
              </p>
            </div>
          )}
          {!plain && <p className="max-w-sm text-base text-text-muted">{t(view.note)}</p>}
          <div className="flex w-full max-w-xs flex-col gap-2">
            {/* Dưới 50%: việc chính là ôn từ sai; còn lại: về Hôm nay */}
            {view.tier === 'low' && view.mistakes && review}
            <Link to="/" className={view.tier === 'low' && view.mistakes ? outline : primary}>{t('backHome')}</Link>
            {view.tier === 'mid' && view.mistakes && review}
            <button type="button" className={outline} onClick={restart}>{t('redo')}</button>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <>
      {/* Màn hẹp: nút ở trên, thanh tiến độ một hàng riêng rộng hết cỡ */}
      <div className="flex flex-wrap items-center justify-end gap-3">
        <StepBar now={index} max={items.length} className="order-last basis-full sm:order-none sm:basis-0 sm:flex-1" />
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

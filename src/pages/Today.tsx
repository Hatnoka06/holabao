import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router'
import { Icon, Mascot, Scene } from '../components/Art'
import Couple from '../components/Couple'
import GoalBar from '../components/GoalBar'
import { ReminderBanner } from '../components/Habits'
import { readWeekGoal, weekGoalProgress } from '../lib/goals'
import { streakScene } from '../lib/coupleScript'
import CoupleCorner from '../components/CoupleCorner'
import WordOfDay, { pickWordOfDay } from '../components/WordOfDay'
import ContentGate from '../components/ContentGate'
import { rememberDays } from '../lib/wardrobe'
import { outline, primary } from '../components/button'
import Loading from '../components/Loading'
import { Card } from '../components/Page'
import StudySwitch from '../components/StudySwitch'
import { byId, entries, units } from '../content'
import { greeting } from '../greeting'
import { db } from '../lib/db'
import { buildPlan, headerMood, weekOf, type PlanItem } from '../lib/plan'
import { GATES } from '../lib/unlock'
import type { Key } from '../i18n'
import { dayKey, newWordLimits, streak } from '../lib/progress'
import { useSettings } from '../settings'
import { useUnits } from '../lib/useCurrentUnit'

const WEEKDAYS = { vi: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] }
const MILESTONES = [7, 30, 100]

export default function Today() {
  const { t, goal, study, lang } = useSettings()
  const { current, passed, unlocked } = useUnits()
  const data = useLiveQuery(async () => {
    const now = new Date()
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
    return {
      logs: await db.dailyLog.toArray(),
      states: await db.reviewStates.toArray(),
      reviewedToday: await db.attempts.where('at').aboveOrEqual(start).filter((a) => a.review).count(),
      finished: await db.attempts.where('at').aboveOrEqual(start).filter((a) => a.kind.startsWith('done:')).toArray(),
    }
  })
  if (!data) return <Loading />

  const now = new Date()
  const today = dayKey(now)
  const log = data.logs.find((l) => l.date === today)
  const checked = new Set(data.logs.filter((l) => l.checkedIn).map((l) => l.date))
  const checkedIn = checked.has(today)
  const days = streak(checked, today)
  const mood = headerMood(now.getHours(), checkedIn, days)
  const yesterday = dayKey(new Date(now.getTime() - 864e5))
  rememberDays(checked.size)
  const away = !checkedIn && checked.size > 0 && !checked.has(yesterday)

  const learned = new Set(data.states.map((s) => s.wordId))
  const own = units.filter((u) => u.lang === study)
  const wordsOf = (id: string) => entries.filter((e) => e.unitId === id)
  const unit = current ?? own[0]
  const unitPlan = buildPlan({
    lang: study,
    due: data.states.filter((s) => s.due <= now.getTime() && byId.has(s.wordId)).length,
    reviewedToday: data.reviewedToday,
    newToday: (study === 'es' ? log?.newEs : log?.newZh) ?? 0,
    limit: newWordLimits(goal)[study],
    unitId: unit.id,
    unitTotal: wordsOf(unit.id).length,
    unitLearned: wordsOf(unit.id).filter((e) => learned.has(e.id)).length,
    skills: ['grammar', 'reading', 'writing', 'listening', 'test'],
    doneSkills: new Set([...data.finished.filter((a) => a.wordId === unit.id).map((a) => a.kind.slice(5)), ...(passed.has(unit.id) ? ['test'] : [])]),
  })
  // Người mới hoàn toàn: Unit còn khóa thì kế hoạch là phần nhập môn, theo thứ tự
  const intros = [
    { id: 'how', key: 'howToLearn' as Key, to: '/intro/how', icon: 'memory-tips' },
    ...GATES[study].map((gate) => ({
      id: gate,
      key: (gate === 'zh.pinyin' ? 'pinyinIntro' : gate === 'zh.hanzi' ? 'hanziIntro' : 'soundsIntro') as Key,
      to: gate === 'zh.pinyin' ? '/intro/pinyin' : gate === 'zh.hanzi' ? '/intro/hanzi' : '/intro/sounds',
      icon: gate === 'zh.pinyin' ? 'pinyin' : gate === 'zh.hanzi' ? 'hanzi' : 'listening',
    })),
  ]
  const introLabel = new Map<string, string>(intros.map((i) => [i.to, t(i.key)]))
  const plan: PlanItem[] = unlocked.has(unit.id)
    ? unitPlan
    : intros.map((i) => ({ id: 'intro', icon: i.icon, to: i.to, count: 0, minutes: 10, done: passed.has(i.id) }))
  const next = plan.find((item) => !item.done) ?? plan[plan.length - 1]

  const minutes = Math.floor((log?.seconds ?? 0) / 60)
  const week = weekOf(today)
  const weekGoal = readWeekGoal()
  const ownWords = entries.filter((e) => e.lang === study)
  const percent = ownWords.length ? Math.round((100 * ownWords.filter((e) => learned.has(e.id)).length) / ownWords.length) : 0
  const ownUnits = units.filter((u) => u.lang === study)
  const unitPath = (skill: string) => (skill === 'vocabulary' ? `/lesson/${unit.id}` : `/unit/${unit.id}/${skill}`)
  const features: Feature[] = [
    { to: unitPath('vocabulary'), icon: 'vocabulary', title: t('vocabulary'), note: t('noteVocabulary'), count: `${ownWords.length} ${t('words')}`, tint: 'sky' },
    { to: unitPath('grammar'), icon: 'grammar', title: t('grammar'), note: t('noteGrammar'), count: `${ownUnits.reduce((n, u) => n + u.grammar.length, 0)} ${t('points')}`, tint: 'peach' },
    { to: unitPath('reading'), icon: 'reading', title: t('readTranslate'), note: t('noteReading'), count: `${ownUnits.reduce((n, u) => n + u.readings.length, 0)} ${t('lessons')}`, tint: 'mint' },
    { to: unitPath('writing'), icon: study === 'zh' ? 'hanzi' : 'writing', title: t('writing'), note: t(study === 'zh' ? 'noteWritingZh' : 'noteWritingEs'), tint: 'pink' },
    { to: unitPath('listening'), icon: 'listening', title: t('listening'), note: t('noteListening'), tint: 'lilac' },
    { to: unitPath('speaking'), icon: 'listening', title: t('speaking'), note: t('noteSpeaking'), tint: 'mint' },
    { to: '/practice/quiz', icon: 'quiz', title: t('quickQuiz'), note: t('noteQuiz'), tint: 'butter' },
    { to: '/dictionary', icon: 'dictionary', title: t('dictionary'), note: t('noteDictionary'), count: `${entries.length} ${t('words')}`, tint: 'peach' },
    { to: '/path', icon: 'path', title: t('path'), note: t('notePath'), count: study === 'zh' ? 'HSK 1–6' : 'A1–C2', tint: 'sky' },
  ]

  return (
    <div data-study={study} className="flex flex-col gap-6 lg:gap-5">
      <header className="rise relative flex flex-col gap-4 overflow-hidden rounded-card border border-line bg-card p-5 lg:flex-row lg:items-center lg:gap-6">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-2xl font-semibold md:text-3xl lg:text-4xl">{t(greeting(now.getHours()))}</h1>
            <span className="idle lg:hidden"><Mascot lang={study} mood={checkedIn ? mood : 'sleep'} size={72} /></span>
          </div>
          {mood === 'worried' && <p role="status" className="font-bold">{t('keepStreak')}</p>}
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 rounded-2xl bg-tint-peach px-3 py-1.5 text-[var(--c-text-light)] dark:bg-tint-peach/15 dark:text-text">
              <Icon name="streak" size={32} />
              <span className="leading-tight">
                <span className="num text-xl font-bold">{days}</span> <span className="text-sm font-bold">{t('streak').toLowerCase()}</span>
                <span className="block text-xs">{t(checkedIn ? 'checkedIn' : 'notCheckedIn')} · <span className="num">{log?.xp ?? 0}</span> XP</span>
              </span>
            </span>
            <ol className="flex gap-1.5 text-center" aria-label={t('thisWeek')}>
              {week.map((day, i) => (
                <li key={day} aria-current={day === today ? 'date' : undefined} className="flex w-10 flex-col items-center gap-0.5">
                  <span className={`text-xs whitespace-nowrap ${day === today ? 'font-extrabold' : 'text-text-muted'}`}>
                    {day === today ? t('todayLabel') : WEEKDAYS[lang][i]}
                  </span>
                  <span className={`num flex size-8 items-center justify-center rounded-full border-2 text-sm font-semibold ${
                    checked.has(day) ? 'border-accent bg-accent text-on-accent' : day === today ? 'border-accent' : 'border-line'
                  }`}>
                    {Number(day.slice(8))}
                  </span>
                </li>
              ))}
            </ol>
            <span className="text-sm text-text-muted">
              {t('thisWeek')} <b className="num text-text">{weekGoalProgress(checked, week, weekGoal).done}/{weekGoal}</b>
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-end">
          <StudySwitch />
          <Link to={next.to} className={`${primary} w-full lg:w-auto`}>{t('continueLearning')}</Link>
        </div>
        <span className="idle hidden lg:block"><Mascot lang={study} mood={checkedIn ? mood : 'sleep'} size={96} /></span>
      </header>

      {/* Màn rộng: cột phải gom Lộ trình tóm tắt, Từ của ngày, góc trò chuyện để trang gọn trong khoảng 1,5 màn hình.
          Màn hẹp: giữ thứ tự Từ của ngày → trò chuyện → kế hoạch → Lộ trình. */}
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start lg:gap-5">
        {/* Màn hẹp: khung này "tan" (contents) để Lộ trình tóm tắt xuống cuối; màn rộng: một cột liền */}
        <div className="contents lg:col-start-2 lg:row-start-1 lg:flex lg:min-w-0 lg:flex-col lg:gap-6">
          <PathSummary
            className="order-last lg:order-none"
            title={unit.title[lang]}
            level={unit.lang === 'es' ? unit.level : `HSK ${unit.level}`}
            unitPercent={wordsOf(unit.id).length ? Math.round((100 * wordsOf(unit.id).filter((e) => learned.has(e.id)).length) / wordsOf(unit.id).length) : 0}
            pathPercent={percent}
          />
          {(() => {
            const word = pickWordOfDay(wordsOf(unit.id), now)
            return word && <ContentGate fallback={null} start={false}><WordOfDay entry={word} /></ContentGate>
          })()}
          <ReminderBanner checkedIn={checkedIn} />
          <CoupleCorner now={now} days={days} checkedIn={checkedIn} away={away} studyDays={checked.size} />
          {checkedIn && MILESTONES.includes(days) && (
            <Card className="flex flex-col items-center gap-2 text-center">
              <div className="w-full"><Couple size={84} scene={streakScene(days)} stage="party" situation="win" /></div>
              <p className="font-extrabold">{t('milestone')}</p>
            </Card>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-6 lg:col-start-1 lg:row-start-1 lg:gap-5">
        <Card>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">{t('todayPlan')}</h2>
            <span className="flex items-center gap-2 text-sm font-bold">
              <Icon name="daily-goal" size={32} />
              <GoalBar label={t('dailyGoal')} now={Math.min(goal, minutes)} max={goal} percent={Math.min(100, (minutes / goal) * 100)} />
              <span className="num">{minutes}/{goal} {t('minutes')}</span>
              <span className="text-text-muted">· <span className="num">{plan.filter((i) => i.done).length}/{plan.length}</span> {t('planProgress')}</span>
            </span>
          </div>
            <ul className="flex flex-col gap-2">
              {plan.map((item) => {
                const current = item === next && !item.done
                return (
                  <li key={item.id + item.to}>
                    <Link
                      to={item.to}
                      className={`flex min-h-16 items-center gap-3 rounded-tile border-2 p-3 ${current ? 'border-accent bg-accent/10' : 'border-line'} ${item.done ? 'opacity-70' : ''}`}
                    >
                      <Icon name={item.icon} size={48} />
                      <span className="min-w-0 flex-1">
                        <span className={`block font-extrabold ${item.done ? 'line-through decoration-2' : ''}`}>
                          {item.id === 'intro' ? introLabel.get(item.to) : t(item.id === 'review' ? 'planReview' : item.id === 'new' ? 'planNew' : item.id === 'test' ? 'unitTest' : item.id)}
                        </span>
                        <span className="block text-sm text-text-muted">
                          {item.done ? t('statusDone') : `${item.count ? `${item.count} ${t(item.id === 'review' ? 'cards' : 'words')} · ` : ''}~${item.minutes} ${t('minutes')}`}
                        </span>
                      </span>
                      {item.done ? (
                        <span className="pop flex size-8 shrink-0 items-center justify-center rounded-full bg-correct text-on-accent" aria-label={t('statusDone')}>
                          <Check />
                        </span>
                      ) : current ? (
                        <span className="rounded-button bg-accent px-3 py-1 text-sm font-extrabold whitespace-nowrap text-on-accent">{t('start')}</span>
                      ) : (
                        <span className="size-8 shrink-0 rounded-full border-2 border-line" aria-label={t('statusTodo')} />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </Card>

          <section className="flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline gap-x-3">
              <h2 className="text-xl font-semibold">{t('whatToday')}</h2>
              <p className="text-base text-text-muted">{t('whatTodayHelp')}</p>
            </div>
            <ul aria-label={t('mainFeatures')} className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {features.slice(0, 6).map((f) => (
                <li key={f.title}>
                  <FeatureCard {...f} />
                </li>
              ))}
            </ul>
            <ul aria-label={t('tools')} className="flex flex-col gap-2 lg:grid lg:grid-cols-3">
              {features.slice(6).map((f) => (
                <li key={f.title}>
                  <ToolRow to={f.to} icon={f.icon} title={f.title} count={f.count} />
                </li>
              ))}
            </ul>
          </section>
        </div>

      </div>
    </div>
  )
}

type Feature = { to: string; icon: string; title: string; note: string; count?: string; tint: 'sky' | 'peach' | 'mint' | 'pink' | 'lilac' | 'butter' }

// Lớp viết đủ để Tailwind nhận ra
const TINTS = {
  sky: 'bg-tint-sky dark:bg-tint-sky/[0.16] dark:!border-tint-sky/50',
  peach: 'bg-tint-peach dark:bg-tint-peach/[0.16] dark:!border-tint-peach/50',
  mint: 'bg-tint-mint dark:bg-tint-mint/[0.16] dark:!border-tint-mint/50',
  pink: 'bg-tint-pink dark:bg-tint-pink/[0.16] dark:!border-tint-pink/50',
  lilac: 'bg-tint-lilac dark:bg-tint-lilac/[0.16] dark:!border-tint-lilac/50',
  butter: 'bg-tint-butter dark:bg-tint-butter/[0.16] dark:!border-tint-butter/50',
}

/** Thẻ tính năng nền pastel: tên, mô tả ngắn, số lượng, hình lớn ở góc */
function FeatureCard({ to, icon, title, note, count, tint }: Feature) {
  return (
    <Link to={to} className={`rise feature relative flex h-full min-h-36 flex-col sm:min-h-44 lg:min-h-36 gap-1 overflow-hidden rounded-card border border-line p-4 text-[var(--c-text-light)] dark:text-text ${TINTS[tint]}`}>
      <span className={`num mb-1 min-h-5 w-fit rounded-full px-2 py-0.5 text-xs font-bold ${count ? 'bg-[var(--c-surface-light)]/80 dark:bg-card' : ''}`}>{count}</span>
      <span className="text-lg leading-tight font-extrabold">{title}</span>
      <span className="text-sm leading-snug opacity-80 sm:pr-10">{note}</span>
      <span className="mt-auto self-end"><Icon name={icon} size={64} /></span>
    </Link>
  )
}

/** Công cụ dạng hàng gọn: không icon lớn, không mô tả, để thứ bậc nhường cho các mục học chính */
function ToolRow({ to, icon, title, count }: { to: string; icon: string; title: string; count?: string }) {
  return (
    <Link to={to} className="flex min-h-11 items-center gap-3 rounded-tile border border-line bg-card px-4 py-2 hover:border-accent">
      <Icon name={icon} size={32} />
      <span className="min-w-0 flex-1 font-bold">{title}</span>
      {count && <span className="num text-sm text-text-muted">{count}</span>}
    </Link>
  )
}

/** Lộ trình tóm tắt ở Hôm nay: Unit đang học, % của Unit, % cả lộ trình, nút mở trang Lộ trình */
function PathSummary({ className, title, level, unitPercent, pathPercent }: { className: string; title: string; level: string; unitPercent: number; pathPercent: number }) {
  const { t } = useSettings()
  return (
    <section aria-labelledby="path-summary" className={`rise flex flex-col gap-3 rounded-card border border-line bg-card p-5 shadow-card ${className}`}>
      <h2 id="path-summary" className="text-xl font-semibold">{t('pathSummary')}</h2>
      <div className="flex items-center gap-3 rounded-tile border-2 border-accent bg-accent/10 p-3">
        <Icon name="path" size={48} />
        <span className="min-w-0 flex-1">
          <span className="block text-sm text-text-muted">{t('learningNow')} · {level}</span>
          <span className="block font-extrabold">{title}</span>
          <span className="mt-1 block h-2 overflow-hidden rounded-full bg-line">
            <span className="block h-full min-w-2 rounded-full bg-accent" style={{ width: `${unitPercent}%` }} />
          </span>
          <span className="mt-1 block text-sm text-text-muted"><span className="num font-bold text-text">{unitPercent}%</span> {t('ofUnit')}</span>
        </span>
      </div>
      <p><span className="num text-3xl font-bold">{pathPercent}%</span> <span className="text-base text-text-muted">{t('ofPath')}</span></p>
      <Link to="/path" className={outline}>{t('openPath')}</Link>
    </section>
  )
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

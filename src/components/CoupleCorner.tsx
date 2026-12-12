import { barFill } from '../lib/barFill'
import { useState } from 'react'
import { CHATS, chatScene, greetScene, type Beat } from '../lib/coupleScript'
import { ASK, bondPoints, countChat, holidayScene, levelOf, savedChats, savedName, STORY, weekdayBeat } from '../lib/coupleLore'
import { dayKey } from '../lib/progress'
import { useSettings } from '../settings'
import Couple, { type Cue } from './Couple'

/**
 * Góc Bao & Churro ở trang Hôm nay: chào theo giờ/ngày lễ/thứ, gọi tên bạn,
 * hàng câu để nói chuyện, hỏi riêng từng đứa, kể chuyện theo chương, thanh độ thân thiết.
 */
export default function CoupleCorner({ now, days, checkedIn, away, studyDays }: { now: Date; days: number; checkedIn: boolean; away: boolean; studyDays: number }) {
  const { t, lang, study } = useSettings()
  const [cue, setCue] = useState<Cue>()
  const [chats, setChats] = useState(savedChats)
  const [caption, setCaption] = useState('')
  const [chapter, setChapter] = useState(0)
  // Chỉ 3 gợi ý đầu, bấm Thêm mới hiện hết (đỡ rối, trang ngắn hơn)
  const [more, setMore] = useState(false)
  const name = savedName()
  const [holiday] = useState(() => holidayScene(now, name))
  const [intro] = useState<Beat[]>(() => {
    const week = weekdayBeat(now)
    return [...(holiday?.beats ?? greetScene({ hour: now.getHours(), days, checkedIn, away, name })), ...(week && !away ? [week] : [])]
  })
  const bond = levelOf(bondPoints(studyDays, chats))
  const open = STORY.filter((c) => c.level <= bond.index)

  const play = (beats: Beat[], text = '') => {
    setCaption(text)
    setCue({ key: Date.now(), beats })
    if (countChat(dayKey(now))) setChats(savedChats())
  }
  const story = () => {
    // Lần đầu kể chương mới nhất vừa mở, sau đó kể lần lượt
    const c = open[(open.length - 1 + chapter) % open.length]
    setChapter((n) => n + 1)
    play([{ bg: c.bg }, ...c.beats], c.title[lang])
  }
  const chip = 'chat-chip min-h-11 rounded-button border-2 border-line bg-bg px-3 text-sm font-bold'

  return (
    <section className="rise overflow-hidden rounded-card border border-line bg-card px-2 pt-2" aria-label={t('coupleCorner')}>
      <Couple sleepy={!checkedIn && !cue && !holiday && (now.getHours() >= 22 || now.getHours() < 5)} stage={holiday?.bg ?? 'auto'} cue={cue} intro={intro} />
      {caption && <p className="px-2 pt-1 text-base font-bold" role="status">{caption}</p>}
      <div className="flex flex-wrap items-center gap-2 px-2 pt-1 pb-2">
        <span className="text-sm font-bold text-text-muted">{t('chatWith')}</span>
        {[
          ...CHATS.map((c) => ({ id: c.id, label: c.label[lang], go: () => play(chatScene(c.id, study)), cls: chip })),
          { id: 'story', label: t('tellStory'), go: story, cls: `${chip} border-accent` },
          { id: 'bao', label: t('askBao'), go: () => play(ASK.bao[Math.floor(Math.random() * ASK.bao.length)]), cls: chip },
          { id: 'churro', label: t('askChurro'), go: () => play(ASK.churro[Math.floor(Math.random() * ASK.churro.length)]), cls: chip },
        ]
          .filter((_, i) => more || i < 3)
          .map((c) => <button key={c.id} type="button" className={c.cls} onClick={c.go}>{c.label}</button>)}
        <button type="button" aria-expanded={more} className="min-h-11 rounded-button px-3 text-sm font-bold text-text-muted underline" onClick={() => setMore(!more)}>{t(more ? 'fewerChats' : 'moreChats')}</button>
      </div>
      <div className="flex flex-col gap-1 px-2 pb-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
          <span className="font-bold whitespace-nowrap">{t('bond')}: {bond.level.name[lang]}</span>
          <span className="text-text-muted">
            {bond.next ? <>{t('bondNext')} {bond.next.name[lang]}</> : t('bondMax')}
            {' · '}<span className="num">{open.length}/{STORY.length}</span> {t('chapters')}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-label={t('bond')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(bond.progress * 100)}>
          <div className="bar-fill h-full w-full rounded-full bg-chinese" style={barFill(bond.progress * 100)} />
        </div>
        <p className="text-xs text-text-muted">{t('bondHelp')}</p>
      </div>
    </section>
  )
}

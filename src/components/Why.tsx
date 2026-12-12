import type { ReactNode } from 'react'
import type { Entry } from '../content'
import type { GrammarPoint } from '../content/schema'
import { useSettings } from '../settings'
import { formulaFor } from '../lib/labels'
import Pinyin from './Pinyin'
import { GenderNote, htmlLang, useMeaning } from './WordCard'

type Both = { vi: string; en: string }

/** Khung "Vì sao?" dưới mỗi câu trả lời */
export function Why({ children }: { children: ReactNode }) {
  const { t } = useSettings()
  return (
    // Thu gọn sẵn để phản hồi ngắn, câu hỏi vẫn ở trong khung nhìn; bấm để đọc giải thích
    <details className="group rounded-2xl border-2 border-line text-left">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-3 text-base font-bold text-text-muted [&::-webkit-details-marker]:hidden">
        {t('why')}
        <span aria-hidden="true" className="transition-transform duration-150 group-open:rotate-180">▾</span>
      </summary>
      <div className="flex flex-col gap-2 px-3 pb-3">{children}</div>
    </details>
  )
}

const Es = ({ lang, children }: { lang: 'es' | 'zh'; children: ReactNode }) => <b lang={htmlLang(lang)}>{children}</b>

/** Từ + phiên âm (tiếng Trung) */
function Term({ entry }: { entry: Entry }) {
  return (
    <>
      <Es lang={entry.lang}>{entry.display}</Es>
      {'pinyin' in entry.word && <> (<Pinyin text={entry.word.pinyin} />)</>}
    </>
  )
}

function Example({ entry }: { entry: Entry }) {
  const { lang } = useSettings()
  const ex = entry.word.examples[0]
  if (!ex) return null
  return (
    <p className="text-base">
      <span lang={htmlLang(entry.lang)} className="font-bold">{ex.text}</span>
      {'pinyin' in ex && ex.pinyin && <> · <Pinyin text={String(ex.pinyin)} /></>}
      {' · '}{ex[lang]}
    </p>
  )
}

/**
 * Câu từ vựng: đúng thì nhắc lại nghĩa và cách dùng; sai thì nói từ/nghĩa bạn chọn thật ra là gì.
 * mode: meaning (nhìn từ chọn nghĩa), term (nhìn nghĩa chọn từ), listen (nghe chọn nghĩa)
 */
export function WordWhy({ entry, picked, mode, note }: { entry: Entry; picked?: Entry; mode: 'meaning' | 'term' | 'listen'; note?: Both }) {
  const { lang } = useSettings()
  const meaning = useMeaning()
  const wrong = picked && picked.id !== entry.id
  const L = (b: Both) => b[lang]
  return (
    <Why>
      {note && <p>{L(note)}</p>}
      {mode === 'listen' && (
        <p>{L({ vi: 'Bạn vừa nghe: ', en: 'You heard: ' })}<Term entry={entry} />.</p>
      )}
      {wrong && picked && (
        <p>
          {mode === 'term' ? (
            <>{L({ vi: 'Bạn chọn ', en: 'You chose ' })}<Term entry={picked} />{L({ vi: ', từ này nghĩa là ', en: ', which means ' })}“{meaning(picked)}”.</>
          ) : (
            <>{L({ vi: 'Bạn chọn “', en: 'You chose “' })}{meaning(picked)}{L({ vi: '”, đó là nghĩa của ', en: '”, which is the meaning of ' })}<Term entry={picked} />.</>
          )}
        </p>
      )}
      <p>
        <Term entry={entry} /> {L({ vi: 'nghĩa là', en: 'means' })} <b>“{meaning(entry)}”</b>.
        {!wrong && picked && L({ vi: ' Bạn chọn đúng.', en: ' Well picked.' })}
      </p>
      {'word' in entry.word && entry.word.pos === 'noun' && <GenderNote word={entry.word} compact />}
      <Example entry={entry} />
    </Why>
  )
}

/** Câu ngữ pháp điền chỗ trống: câu đủ, nghĩa, lựa chọn sai thành câu gì, và quy tắc */
export function ClozeWhy({ point, lang, before, after, answer, picked, translation }: { point?: GrammarPoint; lang: 'es' | 'zh'; before: string; after: string; answer: string; picked?: string; translation?: string }) {
  const { lang: ui } = useSettings()
  const L = (b: Both) => b[ui]
  const wrong = picked !== undefined && picked !== answer
  return (
    <Why>
      {wrong && (
        <p>
          {L({ vi: 'Bạn chọn ', en: 'You chose ' })}<Es lang={lang}>{picked}</Es>
          {L({ vi: ' → câu thành ', en: ' → the sentence becomes ' })}
          <s lang={htmlLang(lang)} className="decoration-wrong decoration-2">{before}{picked}{after}</s>
          {L({ vi: ', không hợp ở đây.', en: ', which doesn’t fit here.' })}
        </p>
      )}
      <p>
        {L({ vi: 'Câu đúng: ', en: 'Correct: ' })}<Es lang={lang}>{before}{answer}{after}</Es>
        {translation && <> · {translation}</>}
      </p>
      {point && <Rule point={point} />}
    </Why>
  )
}

/** Câu xếp chữ: câu đúng, nghĩa; sai thì đặt câu của bạn cạnh câu đúng */
export function OrderWhy({ lang, text, built, translation, point }: { lang: 'es' | 'zh'; text: string; built?: string; translation?: string; point?: GrammarPoint }) {
  const { lang: ui } = useSettings()
  const L = (b: Both) => b[ui]
  return (
    <Why>
      {built && (
        <p>
          {L({ vi: 'Bạn xếp: ', en: 'You built: ' })}<s lang={htmlLang(lang)} className="decoration-wrong decoration-2">{built}</s>
        </p>
      )}
      <p>{L({ vi: 'Câu đúng: ', en: 'Correct: ' })}<Es lang={lang}>{text}</Es>{translation && <> · {translation}</>}</p>
      {built && (
        <p className="text-base">
          {lang === 'zh'
            ? L({ vi: 'Trật tự chuẩn tiếng Trung: ai + khi nào + ở đâu + làm gì. Thời gian và nơi chốn đứng TRƯỚC động từ.', en: 'Chinese order: who + when + where + does what. Time and place go BEFORE the verb.' })
            : L({ vi: 'Trật tự thường gặp: chủ ngữ + (no) + động từ + phần còn lại; tính từ đứng sau danh từ; me, te, se đứng ngay trước động từ.', en: 'Usual order: subject + (no) + verb + the rest; adjectives follow nouns; me, te, se go right before the verb.' })}
        </p>
      )}
      {point && <Rule point={point} />}
    </Why>
  )
}

/** Câu nghe hiểu cả câu: câu đã nghe và nghĩa của nó */
export function LineWhy({ lang, text, pinyin, translation, picked, right }: { lang: 'es' | 'zh'; text: string; pinyin?: string; translation: string; picked?: string; right: boolean }) {
  const { lang: ui } = useSettings()
  const L = (b: Both) => b[ui]
  return (
    <Why>
      <p>
        {L({ vi: 'Câu bạn nghe: ', en: 'You heard: ' })}<Es lang={lang}>{text}</Es>
        {pinyin && <> · <Pinyin text={pinyin} /></>}
      </p>
      <p>{L({ vi: 'Nghĩa: ', en: 'Meaning: ' })}<b>{translation}</b></p>
      {!right && picked && <p className="text-base">{L({ vi: `Bạn chọn “${picked}”: nghĩa này không khớp với câu vừa nghe.`, en: `You chose “${picked}”, which doesn’t match what you heard.` })}</p>}
    </Why>
  )
}

/** Câu gõ chữ: lời nhận xét của bộ chấm (gần đúng, sai mạo từ, sai thanh…) */
export function NoteWhy({ note, children }: { note?: Both; children?: ReactNode }) {
  const { lang } = useSettings()
  if (!note && !children) return null
  return (
    <Why>
      {note && <p>{note[lang]}</p>}
      {children}
    </Why>
  )
}

/** Quy tắc ngắn gọn khi luyện: tên bài, công thức, câu đầu của lời giải thích */
function Rule({ point }: { point: GrammarPoint }) {
  const { lang } = useSettings()
  const first = point.explain[lang].match(/^.*?[.!?](\s|$)/)?.[0] ?? point.explain[lang]
  return (
    <div className="flex flex-col gap-1 rounded-xl bg-accent/10 px-3 py-2 text-sm">
      <p><b>{point.title[lang]}</b></p>
      <p className="font-bold">{formulaFor(point, lang)}</p>
      <p>{first.trim()}</p>
    </div>
  )
}

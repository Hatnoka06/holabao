import type { Sentence as Line } from '../content/schema'
import { useSettings } from '../settings'
import Pinyin from './Pinyin'
import Speak from './Speak'
import { htmlLang } from './WordCard'

/** Nghĩa theo "Ngôn ngữ hiển thị" */
export function usePick() {
  const { show } = useSettings()
  return (item: { vi: string; en: string }) => (show.en && !show.vi ? item.en : item.vi)
}

export default function Sentence({ line, lang }: { line: Line; lang: 'es' | 'zh' }) {
  const { show } = useSettings()
  const pick = usePick()
  return (
    <div className="flex items-start gap-3">
      <Speak text={line.text} lang={lang} />
      <div className="min-w-0">
        <p lang={htmlLang(lang)} className="text-xl font-bold">{line.text}</p>
        {line.pinyin && show.pinyin && <p><Pinyin text={line.pinyin} /></p>}
        <p className="text-text-muted">{pick(line)}</p>
      </div>
    </div>
  )
}

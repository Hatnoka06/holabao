import { splitPinyin, toneOf } from '../lib/pinyin'

const COLORS = ['text-tone0', 'text-tone1', 'text-tone2', 'text-tone3', 'text-tone4']

export default function Pinyin({ text }: { text: string }) {
  return (
    <span lang="zh-Latn">
      {splitPinyin(text).map((part, i) =>
        /\p{L}/u.test(part) ? (
          <span key={i} className={`tone ${COLORS[toneOf(part)]}`}>{part}</span>
        ) : (
          part
        ),
      )}
    </span>
  )
}

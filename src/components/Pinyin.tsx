import { splitPinyin, toneOf } from '../lib/pinyin'

const COLORS = ['text-tone-5', 'text-tone-1', 'text-tone-2', 'text-tone-3', 'text-tone-4']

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

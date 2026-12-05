// Đọc JSON [câu] từ stdin, trả [[{ch, py}]] (pinyin theo ngữ cảnh) bằng pinyin-pro.
import { pinyin } from 'pinyin-pro'
let raw = ''
process.stdin.on('data', (d) => (raw += d))
process.stdin.on('end', () => {
  const out = JSON.parse(raw).map((t) => pinyin(t, { type: 'all' }).map((x) => ({ ch: x.origin, py: x.pinyin, zh: x.isZh })))
  process.stdout.write(JSON.stringify(out))
})

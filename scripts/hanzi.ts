// Chép dữ liệu nét của đúng những chữ Hán có trong bài vào public/hanzi (để viết được khi mất mạng)
import { copyFileSync, mkdirSync, readFileSync, readdirSync } from 'node:fs'
import { INTRO_CHARS } from '../src/content/intro'

const root = new URL('../', import.meta.url)
const out = new URL('public/hanzi/', root)
mkdirSync(out, { recursive: true })

const chars = new Set<string>()
for (const name of readdirSync(new URL('content/zh/', root), { recursive: true, encoding: 'utf8' })) {
  if (!name.endsWith('.json')) continue
  const unit = JSON.parse(readFileSync(new URL(`content/zh/${name}`, root), 'utf8'))
  for (const word of unit.words) for (const char of word.hanzi) chars.add(char)
}
for (const char of INTRO_CHARS) chars.add(char)
for (const char of chars)
  copyFileSync(new URL(`node_modules/hanzi-writer-data/${encodeURIComponent(char)}.json`, root), new URL(`${encodeURIComponent(char)}.json`, out))
// Giấy phép bắt buộc đi kèm dữ liệu nét
copyFileSync(new URL('node_modules/hanzi-writer-data/ARPHICPL.TXT', root), new URL('ARPHICPL.TXT', out))
console.log(`hanzi: ${chars.size} chữ`)

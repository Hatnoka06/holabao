import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { validate, type SourceFile } from './validate'

const files: SourceFile[] = []
const broken: string[] = []
for (const name of readdirSync('content', { recursive: true, encoding: 'utf8' })) {
  if (!name.endsWith('.json')) continue
  const path = join('content', name)
  try {
    files.push({ path, data: JSON.parse(readFileSync(path, 'utf8')) })
  } catch (error) {
    broken.push(`${path}: JSON hỏng: ${(error as Error).message}`)
  }
}

const { errors, warnings } = validate(files)
errors.unshift(...broken)
for (const warning of warnings) console.warn(`CẢNH BÁO ${warning}`)
for (const error of errors) console.error(`LỖI ${error}`)
console.log(`${files.length} file, ${errors.length} lỗi, ${warnings.length} cảnh báo`)
if (errors.length) process.exit(1)

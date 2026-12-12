import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const src = (f: string) => readFileSync(f, 'utf8')

// Màn làm bài, kết quả, thẻ từ ở 1440px: thẻ 560–640px, chữ chính to hơn ở màn rộng
test('Page có khổ "task" 640px ở màn rộng; các màn làm bài dùng nó', () => {
  expect(src('src/components/Page.tsx')).toMatch(/lg:max-w-\[640px\]/)
  for (const f of ['src/pages/Quiz.tsx', 'src/pages/Exam.tsx', 'src/pages/Skill.tsx', 'src/pages/Lesson.tsx', 'src/pages/Review.tsx'])
    expect(src(f), f).toMatch(/<Page task /)
})

test('chữ chính to hơn ở màn rộng: từ đang hỏi, đáp án, màn kết quả', () => {
  expect(src('src/components/WordCard.tsx')).toMatch(/lg:text-5xl/)
  expect(src('src/components/Options.tsx')).toMatch(/lg:text-xl/)
  expect(src('src/components/WordQuestion.tsx')).toMatch(/lg:text-4xl/)
  expect(src('src/components/Series.tsx')).toMatch(/lg:text-5xl/)
})

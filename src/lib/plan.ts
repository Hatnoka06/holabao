import { addDays } from './progress'

export type PlanSkill = 'grammar' | 'reading' | 'writing' | 'listening' | 'test'
const SKILL_MINUTES: Record<PlanSkill, number> = { grammar: 5, reading: 5, writing: 5, listening: 3, test: 8 }

export type PlanItem = { id: 'intro' | 'review' | 'new' | PlanSkill; icon: string; to: string; count: number; minutes: number; done: boolean }

type Input = {
  lang: 'es' | 'zh'
  due: number
  reviewedToday: number
  newToday: number
  limit: number
  unitId: string
  unitTotal: number
  unitLearned: number
  skills?: PlanSkill[]
  doneSkills?: Set<string>
}

/** Kế hoạch một ngày. Trạng thái suy ra từ tiến độ thật, người dùng không tự tick */
export function buildPlan(input: Input): PlanItem[] {
  const plan: PlanItem[] = []
  if (input.due > 0 || input.reviewedToday > 0)
    plan.push({ id: 'review', icon: 'review', to: '/review', count: input.due, minutes: Math.ceil(input.due / 4), done: input.due === 0 })

  const left = Math.max(0, Math.min(input.limit - input.newToday, input.unitTotal - input.unitLearned))
  plan.push({ id: 'new', icon: 'vocabulary', to: `/lesson/${input.unitId}`, count: left, minutes: left, done: left === 0 })
  for (const skill of input.skills ?? [])
    plan.push({ id: skill, icon: skill === 'test' ? 'mock-exam' : skill, to: `/unit/${input.unitId}/${skill}`, count: 0, minutes: SKILL_MINUTES[skill], done: !!input.doneSkills?.has(skill) })
  return plan
}

/** Sau 21 giờ mà chưa check-in thì còn dưới 3 giờ là mất chuỗi */
export const headerMood = (hour: number, checkedIn: boolean, streak: number): 'hello' | 'worried' =>
  hour >= 21 && !checkedIn && streak > 0 ? 'worried' : 'hello'

/** 7 ngày của tuần chứa `today`, từ thứ Hai */
export function weekOf(today: string): string[] {
  const [y, m, d] = today.split('-').map(Number)
  const monday = addDays(today, -((new Date(y, m - 1, d).getDay() + 6) % 7))
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i))
}

/** Kỹ năng không trùng mục nào trong Kế hoạch hôm nay (so theo đường dẫn) */
export function notInPlan<T extends { to: string }>(skills: T[], plan: { to: string }[]): T[] {
  const inPlan = new Set(plan.map((p) => p.to))
  return skills.filter((s) => !inPlan.has(s.to))
}

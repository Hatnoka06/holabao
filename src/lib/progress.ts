export const GOALS = [10, 20, 30, 45, 60, 90, 120, 180] as const
/** Từ mức này trở lên là chế độ tăng tốc (SPEC 10.9) */
export const BOOST = 60

/** SPEC 10.7, 10.9, 10.10 */
export function newWordLimits(goal: number): { es: number; zh: number } {
  if (goal >= 180) return { es: 40, zh: 30 }
  if (goal >= 120) return { es: 30, zh: 25 }
  if (goal >= 90) return { es: 25, zh: 20 }
  if (goal >= 60) return { es: 20, zh: 16 }
  if (goal >= 45) return { es: 15, zh: 12 }
  if (goal >= 30) return { es: 10, zh: 8 }
  if (goal >= 20) return { es: 7, zh: 5 }
  return { es: 4, zh: 3 }
}

export function dayKey(date: Date): string {
  const two = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`
}

export function addDays(key: string, delta: number): string {
  const [y, m, d] = key.split('-').map(Number)
  return dayKey(new Date(y, m - 1, d + delta))
}

/**
 * Số ngày đã check-in trong chuỗi hiện tại. Ngày bỏ lỡ được "nghỉ phép" tự động,
 * tối đa 2 ngày mỗi tháng, không cộng dồn (tạm quyết, xem OPEN_QUESTIONS).
 */
export function streak(checked: Set<string>, today: string): number {
  const used: Record<string, number> = {}
  const first = [...checked].sort()[0]
  if (!first) return 0
  let count = 0
  let day = checked.has(today) ? today : addDays(today, -1)
  for (; day >= first; day = addDays(day, -1)) {
    if (checked.has(day)) count++
    else {
      const month = day.slice(0, 7)
      used[month] = (used[month] ?? 0) + 1
      if (used[month] > 2) break
    }
  }
  return count
}

const DAY = 86_400_000

/**
 * Tốc độ học thật: số Unit đạt mỗi ngày, tính trên 4 tuần gần nhất
 * (ít nhất 7 ngày để một tuần học dồn không làm ước tính quá lạc quan).
 * Chưa đạt đủ 2 Unit thì chưa ước tính.
 */
export function pace(passedAt: number[], now = Date.now()): number | undefined {
  const recent = passedAt.filter((at) => at > now - 28 * DAY)
  if (recent.length < 2) return undefined
  const days = Math.max(7, (now - Math.min(...recent)) / DAY)
  return recent.length / days
}

/**
 * Ngày dự kiến xong từng cấp: đi theo thứ tự lộ trình, cộng dồn số Unit còn lại.
 * `levels` là danh sách cấp theo thứ tự, mỗi cấp kèm số Unit còn lại chưa đạt.
 */
export function levelDates(levels: { level: string; left: number }[], perDay: number | undefined, now = Date.now()) {
  const dates = new Map<string, number>()
  if (!perDay) return dates
  let left = 0
  for (const { level, left: own } of levels) {
    left += own
    if (own === 0) continue
    dates.set(level, now + Math.ceil(left / perDay) * DAY)
  }
  return dates
}

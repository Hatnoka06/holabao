/**
 * Phần màu của thanh tiến độ: rộng hết rãnh, trượt bằng transform (mượt trên máy yếu, không animate width).
 * `min`: luôn chừa một mẩu (rem) để câu đầu vẫn thấy thanh.
 */
export function barFill(percent: number, min = 0) {
  const p = Math.max(0, Math.min(100, percent))
  return { transform: min ? `translateX(max(${p - 100}%, calc(-100% + ${min}rem)))` : `translateX(${p - 100}%)` }
}

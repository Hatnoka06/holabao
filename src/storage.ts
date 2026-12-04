// localStorage có thể bị chặn (chế độ riêng tư), khi đó chỉ không ghi nhớ được
export function read(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* bỏ qua */
  }
}

import { Component, type ReactNode } from 'react'

/**
 * Lỗi bất ngờ khi đang chạy: thay vì trang trắng, hiện lời xin lỗi và nút tải lại.
 * Không dùng useSettings (có thể chính nó lỗi): viết cả hai thứ tiếng.
 */
export default class Crash extends Component<{ children: ReactNode }, { error?: Error }> {
  state: { error?: Error } = {}
  static getDerivedStateFromError(error: Error) {
    return { error }
  }
  componentDidCatch(error: Error) {
    console.error('Holabao gặp lỗi', error)
    // Lỗi tải gói code (bản cũ gọi tệp đã xoá): tự tải lại một lần
    if (/dynamically imported module|Importing a module script failed|Failed to fetch|ChunkLoadError/i.test(error.message)) {
      try {
        if (!sessionStorage.getItem('holabao.rescued')) {
          sessionStorage.setItem('holabao.rescued', '1')
          location.reload()
        }
      } catch {
        /* bỏ qua */
      }
    }
  }
  render() {
    if (!this.state.error) return this.props.children
    return (
      <main className="flex min-h-dvh items-center justify-center p-6">
        <div role="alert" className="flex max-w-sm flex-col items-center gap-3 rounded-card border border-line bg-card p-6 text-center">
          <p className="display text-xl font-bold">Ối, có lỗi rồi</p>
          <p className="text-text-muted">Holabao vừa gặp trục trặc. Tiến độ của bạn vẫn được giữ nguyên. Bấm tải lại để tiếp tục.</p>
          <p className="text-base text-text-muted">Something went wrong. Your progress is safe. Reload to continue.</p>
          <button type="button" className="min-h-11 rounded-2xl bg-accent px-6 font-bold text-on-accent" onClick={() => location.reload()}>
            Tải lại · Reload
          </button>
        </div>
      </main>
    )
  }
}

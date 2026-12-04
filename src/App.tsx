import type { ThemeMode } from './theme'
import { useTheme } from './useTheme'

const MODES: { value: ThemeMode; label: string }[] = [
  { value: 'light', label: 'Sáng' },
  { value: 'dark', label: 'Tối' },
  { value: 'system', label: 'Theo máy' },
]

export default function App() {
  const [mode, setMode] = useTheme()

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-6 px-4 py-8 text-center">
      <img src="/favicon.svg" alt="" width={96} height={96} />
      <h1 className="text-4xl font-extrabold">Holabao</h1>
      <p>Học tiếng Tây Ban Nha và tiếng Trung, nối bằng tiếng Việt và tiếng Anh.</p>

      <ul className="flex flex-wrap justify-center gap-2 font-bold text-ink-on-color">
        <li className="rounded-full bg-es px-4 py-2" lang="es">¡Hola!</li>
        <li className="rounded-full bg-zh px-4 py-2" lang="zh-CN">你好</li>
      </ul>

      <section className="w-full rounded-3xl bg-card p-6 shadow-sm">
        <p className="mb-4">Đang xây dựng. Bài học đầu tiên sẽ có sớm.</p>
        <fieldset>
          <legend className="mb-2 w-full font-bold">Giao diện</legend>
          <div className="grid grid-cols-3 gap-2">
            {MODES.map(({ value, label }) => (
              <label
                key={value}
                className="flex min-h-11 cursor-pointer items-center justify-center rounded-2xl border-2 border-line px-2 font-bold has-checked:border-primary has-checked:bg-primary has-checked:text-ink-on-color has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary"
              >
                <input
                  type="radio"
                  name="theme"
                  className="sr-only"
                  checked={mode === value}
                  onChange={() => setMode(value)}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      </section>
    </main>
  )
}

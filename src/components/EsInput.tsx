import { useRef } from 'react'
import { outline } from './button'

/** Ô gõ tiếng Tây Ban Nha kèm phím dấu (SPEC 5.2 dạng 9) */
export default function EsInput({ id, value, onChange, locked }: { id: string; value: string; onChange: (v: string) => void; locked?: boolean }) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <>
      <input
        id={id}
        ref={input}
        autoFocus
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        lang="es"
        value={value}
        readOnly={locked}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-12 rounded-2xl border-2 border-line bg-bg px-4 text-center text-xl"
      />
      <div className="flex flex-wrap justify-center gap-1">
        {[...'áéíóúñü¿¡'].map((char) => (
          <button
            key={char}
            type="button"
            className={`${outline} min-w-11 px-2`}
            onClick={() => {
              if (locked) return
              onChange(value + char)
              input.current?.focus()
            }}
          >
            {char}
          </button>
        ))}
      </div>
    </>
  )
}

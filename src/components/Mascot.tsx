export type MascotName = 'bao' | 'churro'
export type MascotMood = 'greet' | 'happy' | 'sad' | 'celebrate' | 'sleep'

const INK = '#2b2a33'
const line = { stroke: INK, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

function Face({ mood }: { mood: MascotMood }) {
  const closed = mood === 'sleep'
  const smileEyes = mood === 'happy' || mood === 'celebrate'
  return (
    <g fill="none" {...line}>
      {closed ? (
        <path d="M34 56h10M56 56h10" />
      ) : smileEyes ? (
        <path d="M34 58q5-8 10 0M56 58q5-8 10 0" />
      ) : (
        <g fill={INK}>
          <circle cx="39" cy="56" r="2.5" />
          <circle cx="61" cy="56" r="2.5" />
        </g>
      )}
      {mood === 'sad' ? (
        <path d="M43 71q7-6 14 0" />
      ) : mood === 'sleep' ? (
        <circle cx="50" cy="68" r="3" />
      ) : (
        <path d="M43 66q7 8 14 0" />
      )}
      <g stroke="none" fill="#e85d75" opacity="0.45">
        <circle cx="31" cy="65" r="4" />
        <circle cx="69" cy="65" r="4" />
      </g>
    </g>
  )
}

function Extras({ mood }: { mood: MascotMood }) {
  if (mood === 'greet') return <path d="M86 46q9-8 6-18" fill="none" {...line} />
  if (mood === 'celebrate')
    return (
      <g fill="none" {...line} stroke="#ff8a65">
        <path d="M12 22l8 7M50 4v9M88 22l-8 7" />
      </g>
    )
  if (mood === 'sleep')
    return (
      <path d="M74 14h10l-10 11h10M88 4h7l-7 7h7" fill="none" {...line} stroke="#5b8def" />
    )
  if (mood === 'sad') return <path d="M72 38q7 9 0 12q-7-3 0-12z" fill="#5b8def" />
  return null
}

export default function Mascot({
  name,
  mood = 'greet',
  size = 96,
}: {
  name: MascotName
  mood?: MascotMood
  size?: number
}) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      {name === 'bao' ? (
        <g {...line}>
          <path d="M12 70c0-24 17-46 38-46s38 22 38 46c0 12-17 18-38 18s-38-6-38-18z" fill="#fffdf9" />
          <path d="M50 24v13M38 28l7 11M62 28l-7 11" fill="none" />
        </g>
      ) : (
        <g {...line}>
          <rect x="22" y="12" width="56" height="82" rx="28" fill="#ffb547" />
          <path d="M36 20v20M50 14v26M64 20v20M36 80v8M50 80v12M64 80v8" fill="none" stroke="#b86e12" />
        </g>
      )}
      <Face mood={mood} />
      <Extras mood={mood} />
    </svg>
  )
}

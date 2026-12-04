const PATHS = {
  today: 'M3 11l9-8 9 8M5 10v10h14V10',
  path: 'M6 20c0-6 12-4 12-10S8 8 8 4M5 20h2M7 4h2',
  review: 'M4 12a8 8 0 0113-6l3 3M20 4v5h-5M20 12a8 8 0 01-13 6l-3-3M4 20v-5h5',
  dictionary: 'M5 4h13v16H6a2 2 0 010-4h12M5 4v14',
  profile: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-5 5-6 8-6s7 1 8 6',
}

export type IconName = keyof typeof PATHS

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}

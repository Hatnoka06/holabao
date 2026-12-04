import { useLiveQuery } from 'dexie-react-hooks'
import { units } from '../content'
import { useSettings } from '../settings'
import { db } from './db'
import { currentUnit, unlockedUnits } from './unlock'

/** Unit đã đạt kiểm tra cuối Unit */
export function usePassed() {
  return useLiveQuery(async () => new Set((await db.attempts.where('kind').equals('done:test').toArray()).map((a) => a.wordId)))
}

/** Unit đã mở, Unit đang học của thứ tiếng đang chọn */
export function useUnits() {
  const { study } = useSettings()
  const passed = usePassed()
  const done = passed ?? new Set<string>()
  return { ready: !!passed, passed: done, unlocked: unlockedUnits(units, done), current: currentUnit(units, study, done) }
}

export const useCurrentUnit = () => useUnits().current

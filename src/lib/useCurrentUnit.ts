import { useLiveQuery } from 'dexie-react-hooks'
import { entries, units } from '../content'
import { useSettings } from '../settings'
import { db } from './db'
import { currentUnit } from './practice'

/** Unit đang học của thứ tiếng đang chọn (để lối tắt kỹ năng trỏ đúng bài) */
export function useCurrentUnit() {
  const { study } = useSettings()
  const learned = useLiveQuery(async () => new Set((await db.reviewStates.toArray()).map((s) => s.wordId)))
  return currentUnit(units, entries, study, learned ?? new Set())
}

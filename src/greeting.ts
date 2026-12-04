import type { MascotMood } from './components/Mascot'
import type { Key } from './i18n'

export function greeting(hour: number): { key: Key; mood: MascotMood } {
  if (hour >= 5 && hour < 12) return { key: 'morning', mood: 'greet' }
  if (hour >= 12 && hour < 18) return { key: 'afternoon', mood: 'greet' }
  if (hour >= 18 && hour < 23) return { key: 'evening', mood: 'greet' }
  return { key: 'night', mood: 'sleep' }
}

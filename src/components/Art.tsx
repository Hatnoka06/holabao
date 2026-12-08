import { useEffect, useState } from 'react'
// Mọi hình trong giao diện lấy từ brand kit, không tự vẽ. Nhúng inline để SVG dùng được font của app.
const files = import.meta.glob<string>('/public/brand/{icons,mascots,scenes,logo}/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
})

import { rigMascot } from '../lib/mascotRig'
import { lookSvg, pickLook, savedChoice, savedDays, WARDROBE_EVENT, type Look, type Situation } from '../lib/wardrobe'
import { PREFS_EVENT } from '../lib/prefs'

const art = new Map(
  Object.entries(files).map(([path, svg]) => [
    path.replace('/public/brand/', '').replace('.svg', ''),
    // Bỏ <title> (hình chỉ để trang trí) và cho hình ngoài cùng co theo khung, giữ đúng tỷ lệ
    rig(path, svg.trim().replace(/>\s+</g, '><').replace(/<title>.*?<\/title>/g, '')).replace('<svg ', '<svg width="100%" aria-hidden="true" focusable="false" '),
  ]),
)
function rig(path: string, svg: string) {
  return path.includes('/mascots/') ? rigMascot(svg, path.split('/').pop()!.replace('.svg', '')) : svg
}
// Mỗi linh vật chớp mắt một nhịp riêng cho tự nhiên
const blink = () => ({ '--blink': `${(3.2 + Math.random() * 2.6).toFixed(2)}s`, '--blink-delay': `${(-Math.random() * 4).toFixed(2)}s` })

export type Mood =
  | 'hello' | 'happy' | 'sad' | 'shy' | 'celebrate' | 'sleep' | 'surprised'
  | 'thinking' | 'wink' | 'love' | 'proud' | 'determined' | 'worried'

/** `wear`: SVG đồ mặc/đạo cụ chèn vào trong thân linh vật (cùng thở, nhảy với nhân vật) */
export default function Art({ name, size, className = '', wear = '' }: { name: string; size: number; className?: string; wear?: string }) {
  const [life] = useState(() => (name.startsWith('mascots/') ? blink() : {}))
  const raw = art.get(name)
  if (!raw) throw new Error(`Brand kit không có hình "${name}"`)
  const svg = wear ? raw.replace(/<\/g><\/svg>$/, `${wear}</g></svg>`) : raw
  return (
    <span data-art={name} className={`relative inline-block shrink-0 leading-none ${className}`} style={{ width: size, ...life }} dangerouslySetInnerHTML={{ __html: svg }} />
  )
}

/** `size` là cạnh của ô; icon chiếm 75%. Nền ô chỉ hiện ở chế độ tối (xem .chip trong index.css) */
export const Icon = ({ name, size = 40, className = '' }: { name: string; size?: number; className?: string }) => (
  <span className={`chip ${className}`} style={{ width: size, height: size }}>
    <Art name={`icons/${name}`} size={size * 0.75} />
  </span>
)

/** Đồ đang mặc theo tủ đồ của bạn; đổi trong Hồ sơ là mọi linh vật đổi theo */
export function useLook(who: 'bao' | 'churro', mood: Mood, situation?: Situation): Look {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const again = () => setTick((n) => n + 1)
    window.addEventListener(WARDROBE_EVENT, again)
    window.addEventListener(PREFS_EVENT, again)
    return () => {
      window.removeEventListener(WARDROBE_EVENT, again)
      window.removeEventListener(PREFS_EVENT, again)
    }
  }, [])
  void tick
  return pickLook(who, { mood, situation, choice: savedChoice(), days: savedDays() })
}

/** Tiếng Trung dùng Bao, tiếng Tây Ban Nha dùng Churro. `look` đặt sẵn thì dùng, không thì theo tủ đồ */
export function Mascot({ lang, mood, size = 80, look, situation }: { lang: 'es' | 'zh'; mood: Mood; size?: number; look?: Look; situation?: Situation }) {
  const who = lang === 'zh' ? 'bao' : 'churro'
  const auto = useLook(who, mood, situation)
  return <Art name={`mascots/${who}-${mood}`} size={size} wear={lookSvg(who, look ?? auto, mood)} />
}

export const Scene = ({ name, size = 200 }: { name: string; size?: number }) => (
  <Art name={`scenes/${name}`} size={size} />
)

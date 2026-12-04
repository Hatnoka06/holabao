// Mọi hình trong giao diện lấy từ brand kit, không tự vẽ. Nhúng inline để SVG dùng được font của app.
const files = import.meta.glob<string>('/public/brand/{icons,mascots,scenes,logo}/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const art = new Map(
  Object.entries(files).map(([path, svg]) => [
    path.replace('/public/brand/', '').replace('.svg', ''),
    // Bỏ <title> (hình chỉ để trang trí) và cho hình ngoài cùng co theo khung, giữ đúng tỷ lệ
    svg.trim().replace(/>\s+</g, '><').replace(/<title>.*?<\/title>/g, '').replace('<svg ', '<svg width="100%" aria-hidden="true" focusable="false" '),
  ]),
)

export type Mood =
  | 'hello' | 'happy' | 'sad' | 'shy' | 'celebrate' | 'sleep' | 'surprised'
  | 'thinking' | 'wink' | 'love' | 'proud' | 'determined' | 'worried'

export default function Art({ name, size, className = '' }: { name: string; size: number; className?: string }) {
  const svg = art.get(name)
  if (!svg) throw new Error(`Brand kit không có hình "${name}"`)
  return (
    <span data-art={name} className={`inline-block shrink-0 leading-none ${className}`} style={{ width: size }} dangerouslySetInnerHTML={{ __html: svg }} />
  )
}

/** `size` là cạnh của ô; icon chiếm 75%. Nền ô chỉ hiện ở chế độ tối (xem .chip trong index.css) */
export const Icon = ({ name, size = 40, className = '' }: { name: string; size?: number; className?: string }) => (
  <span className={`chip ${className}`} style={{ width: size, height: size }}>
    <Art name={`icons/${name}`} size={size * 0.75} />
  </span>
)

/** Tiếng Trung dùng Bao, tiếng Tây Ban Nha dùng Churro */
export const Mascot = ({ lang, mood, size = 80 }: { lang: 'es' | 'zh'; mood: Mood; size?: number }) => (
  <Art name={`mascots/${lang === 'zh' ? 'bao' : 'churro'}-${mood}`} size={size} />
)

export const Scene = ({ name, size = 200 }: { name: string; size?: number }) => (
  <Art name={`scenes/${name}`} size={size} />
)

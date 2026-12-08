/**
 * Tủ đồ và đạo cụ của Bao và Churro: vẽ thêm lên SVG linh vật (cùng hệ toạ độ -10 -4 140 124),
 * nằm trong nhóm thân nên thở, nhún, nhảy cùng nhân vật. Chỉ dùng màu của brand kit qua biến CSS.
 */
import type { Mood } from '../components/Art'

export type Who = 'bao' | 'churro'
export type Outfit =
  | 'none' | 'bow' | 'chef' | 'beanie' | 'nightcap' | 'santa' | 'party' | 'grad'
  | 'headband' | 'glasses' | 'sunglasses' | 'flower' | 'cap' | 'scarf' | 'crown' | 'bowtie'
export type Prop =
  | 'book' | 'pencil' | 'tea' | 'fan' | 'lantern' | 'guitar' | 'umbrella' | 'balloon'
  | 'mic' | 'cards' | 'trophy' | 'bouquet' | 'bowl' | 'camera' | 'flag'
export type Situation = 'study' | 'exam' | 'win' | 'pass' | 'sleep'
type Line = { vi: string; en: string }

const O = 'var(--c-outline)'
const W = 'var(--c-bao)' // trắng kem, không đổi theo chế độ tối
const S = `stroke="${O}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`
const s2 = `stroke="${O}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"`

/** Đỉnh đầu (cx, top), nửa bề ngang mũ, mắt, trán, cổ, tay cầm đồ */
const BODY = {
  bao: { cx: 60, top: 31, half: 30, rise: 1, eyes: [[44, 64], [76, 64]] as const, eyeR: 10.5, brow: 50, neck: 0, hand: [92, 76] as const },
  churro: { cx: 60, top: 9, half: 19, rise: 0.72, eyes: [[53, 48], [67, 48]] as const, eyeR: 6.6, brow: 31, neck: 74, hand: [80, 74] as const },
}

function hat(who: Who, kind: Outfit): string {
  const { cx: c, top: t, half: h, rise: k } = BODY[who]
  const up = (n: number) => t - n * k
  switch (kind) {
    case 'chef':
      return `<path d="M${c - h * 0.7} ${t + 2} Q${c - h * 1.1} ${up(14)} ${c - h * 0.5} ${up(22)} Q${c - h * 0.2} ${up(34)} ${c} ${up(26)} Q${c + h * 0.2} ${up(34)} ${c + h * 0.5} ${up(22)} Q${c + h * 1.1} ${up(14)} ${c + h * 0.7} ${t + 2} Z" fill="${W}" ${S}/>` +
        `<rect x="${c - h * 0.72}" y="${t - 6 * k}" width="${h * 1.44}" height="${11 * k}" rx="3" fill="${W}" ${S}/>`
    case 'beanie':
    case 'nightcap':
    case 'santa': {
      const fill = kind === 'beanie' ? 'var(--c-spanish)' : kind === 'santa' ? 'var(--c-wrong)' : 'var(--c-tint-sky)'
      const rim = kind === 'beanie' ? 'var(--c-tint-butter)' : W
      const dome =
        kind === 'beanie'
          ? `<path d="M${c - h * 0.95} ${t + 8} Q${c - h * 0.9} ${up(22)} ${c} ${up(23)} Q${c + h * 0.9} ${up(22)} ${c + h * 0.95} ${t + 8} Z" fill="${fill}" ${S}/>`
          : `<path d="M${c - h * 0.95} ${t + 8} Q${c - h * 0.5} ${up(26)} ${c + h * 0.4} ${up(24)} Q${c + h * 1.2} ${up(22)} ${c + h * 1.35} ${up(-2)} Q${c + h * 0.9} ${up(6)} ${c + h * 0.7} ${up(4)} Q${c + h * 0.95} ${t + 2} ${c + h * 0.95} ${t + 8} Z" fill="${fill}" ${S}/>`
      const ball = kind === 'beanie' ? [c, up(27)] : [c + h * 1.35, up(-3)]
      const stripes = kind === 'nightcap' ? `<path d="M${c - h * 0.4} ${up(8)} L${c - h * 0.1} ${up(16)} M${c + h * 0.2} ${up(12)} L${c + h * 0.5} ${up(18)}" ${s2} fill="none"/>` : ''
      return dome + stripes + `<rect x="${c - h - 2}" y="${t}" width="${h * 2 + 4}" height="${10 * k + 2}" rx="${5 * k + 1}" fill="${rim}" ${S}/>` + `<circle cx="${ball[0]}" cy="${ball[1]}" r="${6 * k + 1}" fill="${W}" ${S}/>`
    }
    case 'party':
      return `<path d="M${c - h * 0.35} ${t + 3} L${c + h * 0.25} ${up(32)} L${c + h * 0.6} ${t + 5} Z" fill="var(--c-chinese)" ${S}/>` +
        `<circle cx="${c + h * 0.05}" cy="${up(4)}" r="2.2" fill="var(--c-tint-butter)"/><circle cx="${c + h * 0.25}" cy="${up(15)}" r="2" fill="var(--c-tint-sky)"/>` +
        `<circle cx="${c + h * 0.25}" cy="${up(33)}" r="${4 * k + 1}" fill="var(--c-churro)" ${S}/>`
    case 'grad':
      return `<path d="M${c - h * 0.6} ${t + 4} L${c - h * 0.6} ${up(6)} Q${c} ${up(12)} ${c + h * 0.6} ${up(6)} L${c + h * 0.6} ${t + 4} Q${c} ${t - 2} ${c - h * 0.6} ${t + 4} Z" fill="${O}" ${S}/>` +
        `<path d="M${c} ${up(22)} L${c + h * 1.25} ${up(12)} L${c} ${up(3)} L${c - h * 1.25} ${up(12)} Z" fill="${O}" ${S}/>` +
        `<path d="M${c} ${up(12)} L${c + h * 1.1} ${up(11)} L${c + h * 1.15} ${t + 6}" fill="none" stroke="var(--c-churro)" stroke-width="2.6" stroke-linecap="round"/>` +
        `<circle cx="${c + h * 1.15}" cy="${t + 8}" r="3" fill="var(--c-churro)" ${s2}/>`
    case 'crown':
      return `<path d="M${c - h * 0.55} ${t + 4} L${c - h * 0.65} ${up(14)} L${c - h * 0.3} ${up(5)} L${c} ${up(18)} L${c + h * 0.3} ${up(5)} L${c + h * 0.65} ${up(14)} L${c + h * 0.55} ${t + 4} Z" fill="var(--c-churro)" ${S}/>` +
        `<circle cx="${c}" cy="${up(2)}" r="2.6" fill="var(--c-chinese)"/>`
    case 'cap':
      return `<path d="M${c - h * 0.98} ${t + 12} Q${c - h} ${up(12)} ${c} ${up(12)} Q${c + h} ${up(12)} ${c + h * 0.98} ${t + 12} Z" fill="var(--c-english)" ${S}/>` +
        `<path d="M${c + h * 0.6} ${t + 10} Q${c + h * 1.8} ${t + 6} ${c + h * 2} ${t + 13} Q${c + h * 1.4} ${t + 16} ${c + h * 0.6} ${t + 14} Z" fill="var(--c-english)" ${S}/>` +
        `<circle cx="${c}" cy="${up(12)}" r="2.6" fill="${W}" ${s2}/>`
    case 'bow': {
      const [x, y] = who === 'bao' ? [84, 40] : [74, 14]
      const r = who === 'bao' ? 1 : 0.75
      return `<path d="M${x} ${y} L${x - 13 * r} ${y - 9 * r} Q${x - 16 * r} ${y} ${x - 13 * r} ${y + 9 * r} Z M${x} ${y} L${x + 13 * r} ${y - 9 * r} Q${x + 16 * r} ${y} ${x + 13 * r} ${y + 9 * r} Z" fill="var(--c-chinese)" ${S}/><circle cx="${x}" cy="${y}" r="${4 * r}" fill="var(--c-blush)" ${S}/>`
    }
    case 'flower': {
      const [x, y] = who === 'bao' ? [36, 40] : [46, 14]
      const petals = [0, 72, 144, 216, 288]
        .map((a) => {
          const rad = (a * Math.PI) / 180
          return `<circle cx="${(x + Math.cos(rad) * 6).toFixed(1)}" cy="${(y + Math.sin(rad) * 6).toFixed(1)}" r="5" fill="var(--c-wrong)" ${s2}/>`
        })
        .join('')
      return petals + `<circle cx="${x}" cy="${y}" r="3.6" fill="var(--c-churro)" ${s2}/>`
    }
    default:
      return ''
  }
}

function face(who: Who, kind: Outfit): string {
  const b = BODY[who]
  const [[lx, ly], [rx, ry]] = b.eyes
  const r = b.eyeR
  if (kind === 'glasses')
    return `<circle cx="${lx}" cy="${ly}" r="${r}" fill="${W}" fill-opacity="0.25" ${S}/><circle cx="${rx}" cy="${ry}" r="${r}" fill="${W}" fill-opacity="0.25" ${S}/>` +
      `<path d="M${lx + r} ${ly - 1} Q${(lx + rx) / 2} ${ly - r * 0.5} ${rx - r} ${ry - 1}" fill="none" ${S}/>`
  if (kind === 'sunglasses')
    return `<rect x="${lx - r}" y="${ly - r * 0.75}" width="${r * 2}" height="${r * 1.5}" rx="${r * 0.6}" fill="${O}" ${S}/><rect x="${rx - r}" y="${ry - r * 0.75}" width="${r * 2}" height="${r * 1.5}" rx="${r * 0.6}" fill="${O}" ${S}/>` +
      `<path d="M${lx + r} ${ly - 2} L${rx - r} ${ry - 2}" ${S}/><path d="M${lx - r * 0.4} ${ly - r * 0.3} l${r * 0.5} 0" stroke="${W}" stroke-width="2" stroke-linecap="round"/>`
  if (kind === 'headband') {
    const y = b.brow
    const word = who === 'bao' ? '加油' : '¡Olé!'
    const band =
      who === 'bao'
        ? `<path d="M16 ${y + 8} Q60 ${y - 10} 104 ${y + 8}" fill="none" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M16 ${y + 8} Q60 ${y - 10} 104 ${y + 8}" fill="none" stroke="var(--c-wrong)" stroke-width="8" stroke-linecap="round"/>`
        : `<rect x="41" y="${y - 5}" width="38" height="10" rx="3" fill="var(--c-wrong)" ${S}/>`
    const tails = who === 'bao' ? `<path d="M102 ${y + 8} l10 -4 M102 ${y + 8} l9 7" ${S}/>` : `<path d="M78 ${y} l9 -4 M78 ${y} l8 6" ${S}/>`
    return band + tails + `<text x="60" y="${who === 'bao' ? y + 3 : y + 3}" text-anchor="middle" font-size="${who === 'bao' ? 9 : 6.5}" font-weight="800" fill="${W}" font-family="var(--font-display), sans-serif">${word}</text>`
  }
  if (kind === 'bowtie') {
    const [x, y] = who === 'bao' ? [60, 92] : [60, b.neck + 4]
    return `<path d="M${x} ${y} L${x - 11} ${y - 7} L${x - 11} ${y + 7} Z M${x} ${y} L${x + 11} ${y - 7} L${x + 11} ${y + 7} Z" fill="var(--c-english)" ${S}/><circle cx="${x}" cy="${y}" r="3.4" fill="var(--c-english)" ${S}/>`
  }
  if (kind === 'scarf') {
    if (who === 'bao') return `<path d="M22 88 Q60 100 98 88 L96 96 Q60 108 24 96 Z" fill="var(--c-wrong)" ${S}/><path d="M80 96 l4 12 l-9 0 l-2 -10" fill="var(--c-wrong)" ${S}/>`
    return `<rect x="40" y="${b.neck}" width="40" height="11" rx="5.5" fill="var(--c-wrong)" ${S}/><path d="M68 ${b.neck + 9} l5 18 l-9 0 l-3 -16" fill="var(--c-wrong)" ${S}/>`
  }
  return ''
}

const HATS: Outfit[] = ['chef', 'beanie', 'nightcap', 'santa', 'party', 'grad', 'crown', 'cap', 'bow', 'flower']

/** Đồ mặc: một món trên đầu và một món trên mặt/cổ */
export type Look = { hat?: Outfit; extra?: Outfit; prop?: Prop }

export function lookSvg(who: Who, look: Look, mood: Mood): string {
  const closed = mood === 'sleep'
  let out = ''
  if (look.extra && !(closed && (look.extra === 'glasses' || look.extra === 'sunglasses'))) out += face(who, look.extra)
  if (look.hat) out += hat(who, look.hat)
  if (look.prop) out += propSvg(who, look.prop)
  return out ? `<g class="m-wear">${out}</g>` : ''
}

/* ===== Đạo cụ cầm tay: vẽ trong ô 40×40 rồi đặt cạnh tay ===== */

function propBox(p: Prop): string {
  switch (p) {
    case 'book':
      return `<path d="M20 10 Q10 5 2 8 L2 34 Q10 31 20 36 Q30 31 38 34 L38 8 Q30 5 20 10 Z" fill="var(--c-english)" ${S}/><path d="M20 10 L20 36" ${S}/><path d="M7 15 l8 1 M7 21 l8 1 M25 16 l8 -1 M25 22 l8 -1" stroke="${W}" stroke-width="2" stroke-linecap="round"/>`
    case 'pencil':
      return `<path d="M6 34 L10 24 L30 4 L36 10 L16 30 Z" fill="var(--c-churro)" ${S}/><path d="M6 34 L10 24 L16 30 Z" fill="${W}" ${S}/><path d="M26 8 L32 14" ${S}/>`
    case 'tea':
      return `<path d="M6 16 L30 16 L27 34 Q18 38 9 34 Z" fill="${W}" ${S}/><path d="M30 20 Q38 20 36 27 Q34 31 28 30" fill="none" ${S}/><path d="M13 12 Q10 8 13 4 M21 12 Q18 8 21 4" fill="none" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/><path d="M10 24 l14 0" stroke="var(--c-correct)" stroke-width="3" stroke-linecap="round"/>`
    case 'fan':
      return `<path d="M20 36 L2 14 Q20 -2 38 14 Z" fill="var(--c-wrong)" ${S}/><path d="M20 36 L10 8 M20 36 L20 4 M20 36 L30 8" ${s2}/><circle cx="20" cy="15" r="3" fill="var(--c-churro)"/>`
    case 'lantern':
      return `<path d="M20 0 L20 6" ${S}/><rect x="12" y="5" width="16" height="4" rx="1.5" fill="var(--c-churro)" ${S}/><ellipse cx="20" cy="19" rx="14" ry="11" fill="var(--c-wrong)" ${S}/><path d="M14 9 Q10 19 14 29 M26 9 Q30 19 26 29" fill="none" ${s2}/><rect x="12" y="29" width="16" height="4" rx="1.5" fill="var(--c-churro)" ${S}/><path d="M16 33 l-1 6 M20 33 l0 7 M24 33 l1 6" stroke="var(--c-churro)" stroke-width="2" stroke-linecap="round"/>`
    case 'guitar':
      return `<path d="M24 14 L38 0" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M24 14 L38 0" stroke="var(--c-spanish)" stroke-width="2.4" stroke-linecap="round"/><circle cx="14" cy="27" r="11" fill="var(--c-spanish)" ${S}/><circle cx="22" cy="17" r="8" fill="var(--c-spanish)" ${S}/><circle cx="16" cy="24" r="3.5" fill="${O}"/>`
    case 'umbrella':
      return `<path d="M2 18 Q20 -6 38 18 Q33 14 29 18 Q24 13 20 18 Q16 13 11 18 Q7 14 2 18 Z" fill="var(--c-chinese)" ${S}/><path d="M20 18 L20 34 Q20 39 15 38" fill="none" ${S}/>`
    case 'balloon':
      return `<ellipse cx="20" cy="12" rx="11" ry="13" fill="var(--c-chinese)" ${S}/><path d="M18 25 l2 3 l2 -3 Z" fill="var(--c-chinese)" ${s2}/><path d="M20 28 Q16 34 20 40" fill="none" stroke="${O}" stroke-width="2" stroke-linecap="round"/><path d="M15 7 q2 -3 5 -3" stroke="${W}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`
    case 'mic':
      return `<rect x="13" y="2" width="14" height="18" rx="7" fill="var(--c-text-muted-light)" ${S}/><path d="M20 20 L20 38" ${S}/><path d="M14 10 l12 0 M14 14 l12 0" stroke="${W}" stroke-width="1.6"/>`
    case 'cards':
      return `<rect x="4" y="8" width="22" height="28" rx="4" fill="var(--c-tint-butter)" ${S} transform="translate(0 0)"/><rect x="14" y="4" width="22" height="28" rx="4" fill="${W}" ${S}/><text x="25" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="${O}" font-family="var(--font-display), sans-serif">A</text>`
    case 'trophy':
      return `<path d="M10 4 L30 4 L28 18 Q20 26 12 18 Z" fill="var(--c-churro)" ${S}/><path d="M10 8 Q2 8 5 15 Q7 18 12 17 M30 8 Q38 8 35 15 Q33 18 28 17" fill="none" ${S}/><path d="M20 23 L20 30" ${S}/><rect x="11" y="30" width="18" height="7" rx="2" fill="var(--c-spanish)" ${S}/>`
    case 'bouquet':
      return `<path d="M12 22 L20 38 L28 22 Z" fill="var(--c-tint-mint)" ${S}/><circle cx="13" cy="14" r="6" fill="var(--c-chinese)" ${S}/><circle cx="27" cy="14" r="6" fill="var(--c-blush)" ${S}/><circle cx="20" cy="9" r="6" fill="var(--c-wrong)" ${S}/>`
    case 'bowl':
      return `<path d="M4 18 L36 18 Q34 34 20 34 Q6 34 4 18 Z" fill="var(--c-tint-sky)" ${S}/><path d="M9 18 Q12 12 16 18 Q20 12 24 18 Q28 12 31 18" fill="var(--c-churro)" ${s2}/><path d="M24 16 L36 0 M28 17 L39 3" ${S}/>`
    case 'camera':
      return `<rect x="3" y="11" width="34" height="23" rx="5" fill="var(--c-text-muted-light)" ${S}/><rect x="12" y="6" width="12" height="7" rx="2" fill="var(--c-text-muted-light)" ${S}/><circle cx="20" cy="22" r="7" fill="${W}" ${S}/><circle cx="20" cy="22" r="3" fill="${O}"/>`
    case 'flag':
      return `<path d="M6 40 L6 2" ${S}/><path d="M6 4 Q16 0 24 4 Q32 8 38 4 L38 20 Q32 24 24 20 Q16 16 6 20 Z" fill="var(--c-correct)" ${S}/>`
  }
}

/** Đồ cầm trước người, phía bên tay phải; ô, bóng bay giơ cao */
function propSvg(who: Who, p: Prop): string {
  const [hx, hy] = BODY[who].hand
  const high = p === 'umbrella' || p === 'balloon' || p === 'flag'
  const scale = who === 'bao' ? 0.95 : 0.8
  const x = hx - 20 * scale
  const y = high ? (who === 'bao' ? -6 : -14) : hy - 20 * scale
  return `<g class="m-prop m-prop-${p}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale})">${propBox(p)}</g>`
}

/* ===== Tủ đồ: mở dần theo số ngày học liên tiếp ===== */

export type Item = { id: Outfit; name: Line; days: number; slot: 'hat' | 'extra' }
const it = (id: Outfit, vi: string, en: string, days: number): Item => ({ id, name: { vi, en }, days, slot: HATS.includes(id) ? 'hat' : 'extra' })

export const WARDROBE: Record<Who, Item[]> = {
  bao: [
    it('bow', 'Nơ hồng', 'Pink bow', 0),
    it('glasses', 'Kính tròn', 'Round glasses', 0),
    it('beanie', 'Mũ len', 'Beanie', 3),
    it('flower', 'Hoa cài tóc', 'Hair flower', 5),
    it('chef', 'Mũ đầu bếp', 'Chef hat', 7),
    it('scarf', 'Khăn quàng', 'Scarf', 10),
    it('headband', 'Băng đô 加油', '加油 headband', 14),
    it('party', 'Mũ tiệc', 'Party hat', 21),
    it('grad', 'Mũ tốt nghiệp', 'Grad cap', 30),
    it('crown', 'Vương miện công chúa', 'Princess crown', 60),
  ],
  churro: [
    it('bowtie', 'Nơ cổ quý ông', 'Bow tie', 0),
    it('scarf', 'Khăn quàng', 'Scarf', 0),
    it('cap', 'Mũ lưỡi trai', 'Cap', 3),
    it('sunglasses', 'Kính râm', 'Sunglasses', 7),
    it('glasses', 'Kính tròn', 'Round glasses', 10),
    it('headband', 'Băng đô ¡Olé!', '¡Olé! headband', 14),
    it('party', 'Mũ tiệc', 'Party hat', 21),
    it('grad', 'Mũ tốt nghiệp', 'Grad cap', 30),
    it('crown', 'Vương miện nhà vua', 'King’s crown', 60),
  ],
}

export const WARDROBE_KEY = 'holabao.wardrobe'
export type Choice = { bao: Outfit | 'auto'; churro: Outfit | 'auto'; stage: Backdrop | 'auto' }
export const DEFAULT_CHOICE: Choice = { bao: 'auto', churro: 'auto', stage: 'auto' }

export function readChoice(raw: string | null): Choice {
  try {
    return { ...DEFAULT_CHOICE, ...(raw ? (JSON.parse(raw) as Partial<Choice>) : {}) }
  } catch {
    return DEFAULT_CHOICE
  }
}

/** Số theo ngày để mỗi ngày tự chọn một bộ khác */
const daySeed = (d: Date) => d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate()

/**
 * Chọn đồ: tình huống (thi thì băng đô, đỗ thì mũ tốt nghiệp…) > ngủ > bạn chọn > mùa lễ > mỗi ngày một bộ.
 */
export function pickLook(who: Who, opts: { mood?: Mood; situation?: Situation; choice?: Choice; now?: Date; days?: number } = {}): Look {
  const now = opts.now ?? new Date()
  const s = opts.situation
  if (s === 'exam') return { hat: undefined, extra: 'headband' }
  if (s === 'pass') return { hat: 'grad' }
  if (s === 'win') return { hat: 'party' }
  if (s === 'sleep' || opts.mood === 'sleep') return { hat: 'nightcap' }
  if (s === 'study') return { extra: 'glasses', hat: who === 'bao' ? 'bow' : undefined }
  const chosen = opts.choice?.[who]
  if (chosen && chosen !== 'auto') return HATS.includes(chosen) ? { hat: chosen } : { extra: chosen }
  if (chosen === 'auto' || !chosen) {
    if (now.getMonth() === 11 && now.getDate() >= 15) return { hat: 'santa', extra: who === 'churro' ? 'scarf' : undefined }
    if (now.getMonth() === 0 && now.getDate() <= 3) return { hat: 'party' }
  }
  const open = WARDROBE[who].filter((i) => i.days <= (opts.days ?? 0))
  const pick = open[(daySeed(now) + (who === 'churro' ? 3 : 0)) % open.length]
  return pick.slot === 'hat' ? { hat: pick.id } : { extra: pick.id }
}

/* ===== Phông nền sân khấu ===== */

export type Backdrop = 'morning' | 'park' | 'beach' | 'sunset' | 'night' | 'classroom' | 'party' | 'garden' | 'cafe'
export const BACKDROPS: { id: Backdrop; name: Line }[] = [
  { id: 'morning', name: { vi: 'Buổi sáng', en: 'Morning' } },
  { id: 'park', name: { vi: 'Công viên', en: 'Park' } },
  { id: 'garden', name: { vi: 'Vườn hoa đào', en: 'Blossom garden' } },
  { id: 'beach', name: { vi: 'Bãi biển', en: 'Beach' } },
  { id: 'cafe', name: { vi: 'Quán cà phê', en: 'Café' } },
  { id: 'classroom', name: { vi: 'Lớp học', en: 'Classroom' } },
  { id: 'sunset', name: { vi: 'Hoàng hôn', en: 'Sunset' } },
  { id: 'night', name: { vi: 'Đêm sao', en: 'Starry night' } },
  { id: 'party', name: { vi: 'Bữa tiệc', en: 'Party' } },
]

/** Theo giờ: sáng, ban ngày (mỗi ngày một nơi), chiều tà, đêm */
export function pickBackdrop(now = new Date(), choice?: Choice): Backdrop {
  if (choice && choice.stage !== 'auto') return choice.stage
  const h = now.getHours()
  if (h >= 21 || h < 5) return 'night'
  if (h >= 17) return 'sunset'
  if (h < 10) return 'morning'
  const day: Backdrop[] = ['park', 'garden', 'beach', 'cafe', 'classroom']
  return day[daySeed(now) % day.length]
}

/* ===== Lưu lựa chọn và số ngày học (để mở đồ), báo cho mọi linh vật đổi đồ ngay ===== */

export const WARDROBE_EVENT = 'holabao:wardrobe'
const DAYS_KEY = 'holabao.days'

function store(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function savedChoice(): Choice {
  return readChoice(store(WARDROBE_KEY))
}

export function saveChoice(choice: Choice) {
  try {
    localStorage.setItem(WARDROBE_KEY, JSON.stringify(choice))
  } catch {
    /* chế độ riêng tư: chỉ không ghi nhớ */
  }
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(WARDROBE_EVENT))
}

/** Trang Hôm nay ghi lại chuỗi ngày, các linh vật ở trang khác dùng để biết đồ nào đã mở */
export function rememberDays(days: number) {
  if (store(DAYS_KEY) === String(days)) return
  try {
    localStorage.setItem(DAYS_KEY, String(days))
  } catch {
    /* bỏ qua */
  }
}

export const savedDays = () => Number(store(DAYS_KEY) ?? 0) || 0

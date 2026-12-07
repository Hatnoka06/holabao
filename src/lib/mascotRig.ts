/**
 * Gắn "khớp" cho SVG linh vật để từng phần cử động được, không vẽ lại hình:
 * mắt (chớp, nhìn theo), má (ửng), tay (vẫy), thân (thở, nhún), bóng dưới chân,
 * và đồ trang trí (nước mắt rơi, sao lấp lánh, chữ Z bay, tim đập, giấy màu).
 */
import tokens from '../../brand/tokens.json'

const { outline: DARK, bao, churro, blush, chinese, surface } = { ...tokens.color, surface: tokens.color.surface.light }
const BODY = { bao: { tag: 'path', fill: bao }, churro: { tag: 'rect', fill: churro } } as const

/** Sắc độ (0–360) của một mã màu, để nhận nước mắt xanh và ngôi sao vàng */
function hue(hex = '') {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  if ([r, g, b].some(Number.isNaN)) return -1
  const max = Math.max(r, g, b)
  const d = max - Math.min(r, g, b)
  if (!d) return -1
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return (h * 60 + 360) % 360
}

type El = { tag: string; raw: string; attr: (name: string) => string | undefined }

function parse(inner: string): El[] {
  const out: El[] = []
  const re = /<(\w+)\b([^>]*?)(?:\/>|>([\s\S]*?)<\/\1>)/g
  for (let m; (m = re.exec(inner)); ) {
    const attrs = m[2]
    out.push({ tag: m[1], raw: m[0], attr: (name) => new RegExp(`\\s${name}="([^"]*)"`).exec(attrs)?.[1] })
  }
  return out
}

const start = (d = '') => /M\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/.exec(d)?.slice(1).map(Number) ?? [60, 60]

export function rigMascot(svg: string, name: string): string {
  const who = name.includes('churro') ? 'churro' : 'bao'
  const mood = /-(\w+)$/.exec(name)?.[1] ?? 'hello'
  const open = /^<svg[^>]*>/.exec(svg)?.[0]
  if (!open) return svg
  const els = parse(svg.slice(open.length, svg.lastIndexOf('</svg>')))
  const bodyAt = els.findIndex((e) => e.tag === BODY[who].tag && e.attr('fill') === BODY[who].fill)
  const parts: string[] = []
  let arm = 0
  for (let i = 0; i < els.length; i++) {
    const e = els[i]
    const next = els[i + 1]
    const fill = e.attr('fill')
    // Tay: đường nét + bàn tay tròn, nằm trước thân
    if (i < bodyAt && e.tag === 'path' && next?.tag === 'circle') {
      const [x, y] = start(e.attr('d'))
      const side = x < 60 ? 'l' : 'r'
      parts.push(`<g class="m-arm m-arm-${side}" style="transform-origin:${x}px ${y}px">${e.raw}${next.raw}</g>`)
      arm++
      i++
      continue
    }
    // Mắt: tròng đen (+ đốm sáng ngay sau)
    const eyeLike = fill === DARK && (e.tag === 'ellipse' ? Number(e.attr('ry')) >= 4 && Number(e.attr('cy')) < (who === 'bao' ? 72 : 52) : e.tag === 'circle' && Number(e.attr('r')) >= 2.7 && Number(e.attr('cx')) < 95)
    if (eyeLike) {
      const shine = next?.tag === 'circle' && next.attr('fill') === surface ? next.raw : ''
      parts.push(`<g class="m-eye"><g class="m-look">${e.raw}${shine}</g></g>`)
      if (shine) i++
      continue
    }
    if (e.tag === 'ellipse' && fill === blush) parts.push(`<g class="m-cheek">${e.raw}</g>`)
    else if (e.tag === 'path' && hue(fill) > 190 && hue(fill) < 240) parts.push(`<g class="m-tear">${e.raw}</g>`)
    else if (e.tag === 'path' && hue(fill) > 35 && hue(fill) < 55) parts.push(`<g class="m-spark">${e.raw}</g>`)
    else if (e.tag === 'text') parts.push(`<g class="m-z">${e.raw}</g>`)
    else if (e.tag === 'rect' && e.attr('transform')) parts.push(`<g class="m-confetti">${e.raw}</g>`)
    else if (fill === chinese || (fill === blush && e.tag === 'path' && mood === 'love')) parts.push(`<g class="m-heart">${e.raw}</g>`)
    else parts.push(e.raw)
  }
  const ground = who === 'bao' ? '<ellipse class="m-shadow" cx="60" cy="104" rx="36" ry="4.5"/>' : '<ellipse class="m-shadow" cx="60" cy="116" rx="22" ry="3.5"/>'
  const svgOpen = open.replace('<svg ', `<svg class="mascot" data-who="${who}" data-mood="${mood}" data-arms="${arm}" `)
  return `${svgOpen}${ground}<g class="m-body">${parts.join('')}</g></svg>`
}

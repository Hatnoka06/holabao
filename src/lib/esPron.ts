/**
 * Phiên âm cách đọc tiếng Tây Ban Nha cho người Việt.
 * Tách âm tiết theo luật chính tả TBN, tìm trọng âm, rồi viết lại bằng chữ Việt.
 * Âm tiết nhấn viết HOA: "estudiante" → "êx-tu-ĐYAN-tê".
 * Gần đúng có chủ đích; c/z trước e, i ghi "x" (giọng Mỹ Latin, DELE chấp nhận cả hai).
 */

type Seg = { p: string; vowel: boolean; stress?: boolean }

const ACCENT: Record<string, string> = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' }
const STRONG = new Set(['a', 'e', 'o'])
const FRONT = /^[eêiy]/

function toSegments(word: string): Seg[] {
  const w = word.toLowerCase()
  const out: Seg[] = []
  const V = (p: string, stress = false) => out.push({ p, vowel: true, stress })
  const C = (p: string) => out.push({ p, vowel: false })
  for (let i = 0; i < w.length; i++) {
    const c = w[i]
    const n = w[i + 1] ?? ''
    const front = /[eiéí]/.test(n)
    if (ACCENT[c]) V(ACCENT[c], true)
    else if ('aeiou'.includes(c)) V(c)
    else if (c === 'ü') V('u')
    else if (c === 'y') {
      // y cuối từ hoặc đứng một mình là nguyên âm i
      if (i === w.length - 1 || (!/[aeiouáéíóú]/.test(n) && i > 0)) V('i')
      else C('y')
    } else if (c === 'h') {
      if (n === 'i' && /[aeo]/.test(w[i + 2] ?? '') && i === 0) {
        C('y')
        i++
      }
      // h còn lại câm (ch xử lý ở c)
    } else if (c === 'c') {
      if (n === 'h') { C('ch'); i++ }
      else C(front ? 's' : 'k')
    } else if (c === 'q') {
      C('k')
      if (n === 'u') i++
    } else if (c === 'g') {
      if (n === 'u' && /[eiéí]/.test(w[i + 2] ?? '')) { C('g'); i++ }
      else C(front ? 'x' : 'g')
    } else if (c === 'j') C('x')
    else if (c === 'l') {
      if (n === 'l') { C('y'); i++ } else C('l')
    } else if (c === 'r') {
      if (n === 'r') { C('rr'); i++ }
      else C(i === 0 || /[lns]/.test(w[i - 1]) ? 'rr' : 'r')
    } else if (c === 'ñ') C('ny')
    else if (c === 'z') C('s')
    else if (c === 'v') C('b')
    else if (c === 'x') { C('k'); C('s') }
    else if (c === 'w') C('u')
    else if (/[bdfkmnpst]/.test(c)) C(c)
  }
  return out
}

const joinable = (a: Seg, b: Seg) =>
  !(STRONG.has(a.p) && STRONG.has(b.p)) && !(!STRONG.has(a.p) && a.stress) && !(!STRONG.has(b.p) && b.stress) && a.p !== b.p

const ONSET2 = /^[pbkgftd][lr]$/

type Syl = { onset: string[]; nucleus: Seg[]; coda: string[] }

export function syllables(word: string): { syls: Syl[]; stress: number } {
  const segs = toSegments(word)
  // gom nguyên âm thành hạt nhân
  const units: (Seg[] | string)[] = []
  for (const s of segs) {
    const last = units[units.length - 1]
    if (s.vowel && Array.isArray(last) && joinable(last[last.length - 1], s)) last.push(s)
    else units.push(s.vowel ? [s] : s.p)
  }
  const syls: Syl[] = []
  let pending: string[] = []
  for (const u of units) {
    if (typeof u === 'string') { pending.push(u); continue }
    if (syls.length === 0) {
      syls.push({ onset: pending, nucleus: u, coda: [] })
    } else {
      const k = pending.length
      let split = k === 0 ? 0 : k === 1 ? 0 : ONSET2.test(pending.slice(-2).join('')) ? k - 2 : k - 1
      if (split < 0) split = 0
      syls[syls.length - 1].coda.push(...pending.slice(0, split))
      syls.push({ onset: pending.slice(split), nucleus: u, coda: [] })
    }
    pending = []
  }
  if (syls.length === 0) return { syls: [], stress: -1 }
  syls[syls.length - 1].coda.push(...pending)

  let stress = syls.findIndex((s) => s.nucleus.some((v) => v.stress))
  if (stress < 0) {
    const last = word.toLowerCase().replace(/[^a-záéíóúüñ]/g, '').slice(-1)
    stress = syls.length > 1 && /[aeiouns]/.test(last) ? syls.length - 2 : syls.length - 1
  }
  return { syls, stress }
}

const VOWEL: Record<string, string> = { a: 'a', e: 'ê', i: 'i', o: 'ô', u: 'u' }
const ONSET: Record<string, string> = { d: 'đ', f: 'ph', ny: 'nh', x: 'kh', y: 'd', s: 'x' }
const CODA: Record<string, string> = { s: 'x', d: 'đ', k: 'c', x: 'kh', g: 'c', f: 'ph' }

function renderNucleus(vs: Seg[]): { text: string; glideU: boolean } {
  let main = vs.findIndex((v) => STRONG.has(v.p))
  if (main < 0) main = vs.length - 1
  const m = vs[main].p
  let pre = ''
  let glideU = false
  for (const g of vs.slice(0, main)) {
    if (g.p === 'i') pre += 'y'
    else { glideU = true; pre += m === 'a' ? 'o' : 'u' }
  }
  let core = pre + VOWEL[m]
  if (pre === 'u' && m === 'i') core = 'uy'
  if (pre === 'o' && m === 'a') core = 'oa'
  if (pre.endsWith('y') && m === 'i') core = pre + 'i'
  for (const g of vs.slice(main + 1)) core += g.p === 'u' && m === 'a' ? 'o' : g.p === 'i' ? 'i' : 'u'
  return { text: core, glideU }
}

function renderSyl(s: Syl): string {
  const { text: nuc, glideU } = renderNucleus(s.nucleus)
  const onset = s.onset
    .map((c, i) => {
      if (c === 'k') return i === s.onset.length - 1 && glideU ? 'q' : FRONT.test(nuc) && i === s.onset.length - 1 ? 'k' : 'c'
      if (c === 'g') return FRONT.test(nuc) && i === s.onset.length - 1 ? 'gh' : 'g'
      return ONSET[c] ?? c
    })
    .join('')
  // q + "o" → "qu" (qua, quê)
  const body = onset.endsWith('q') ? onset + (nuc.startsWith('o') ? 'u' + nuc.slice(1) : nuc) : onset + nuc
  return body + s.coda.map((c) => CODA[c] ?? c).join('')
}

function wordReading(word: string, phrase: boolean): string {
  const { syls, stress } = syllables(word)
  if (syls.length === 0) return word
  return syls
    .map((s, i) => {
      const r = renderSyl(s)
      return i === stress && (syls.length > 1 || !phrase) ? r.toUpperCase() : r
    })
    .join('-')
}

/** Cách đọc cả cụm: "el estudiante" → "el êx-tu-ĐYAN-tê" */
export function esReading(text: string): string {
  const words = text.split(/\s+/).filter(Boolean)
  return words
    .map((w) => {
      const core = w.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '')
      return core ? wordReading(core, words.length > 1) : w
    })
    .join(' ')
}

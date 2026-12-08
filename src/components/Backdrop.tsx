import type { ReactNode } from 'react'
import type { Backdrop as Kind } from '../lib/wardrobe'

/** Phông nền sân khấu của Bao và Churro: vẽ nhẹ bằng màu tint, nét mảnh, để nhân vật vẫn nổi bật */
const O = 'var(--c-outline)'
const line = { stroke: O, strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path className="bd-cloud" d={`M${x} ${y} q${-14 * s} 0 ${-12 * s} ${-12 * s} q${2 * s} ${-12 * s} ${16 * s} ${-9 * s} q${8 * s} ${-14 * s} ${24 * s} ${-4 * s} q${16 * s} ${-2 * s} ${14 * s} ${13 * s} q${4 * s} ${12 * s} ${-10 * s} ${12 * s} Z`} fill="var(--c-bao)" {...line} />
  )
}

function Tree({ x, blossom = false }: { x: number; blossom?: boolean }) {
  return (
    <g>
      <path d={`M${x} 188 L${x} 140`} {...line} strokeWidth={5} />
      <path d={`M${x} 188 L${x} 140`} stroke="var(--c-spanish)" strokeWidth={2.5} strokeLinecap="round" />
      <circle cx={x} cy={120} r={26} fill={blossom ? 'var(--c-tint-pink)' : 'var(--c-tint-mint)'} {...line} />
      <circle cx={x - 18} cy={134} r={16} fill={blossom ? 'var(--c-tint-pink)' : 'var(--c-tint-mint)'} {...line} />
      <circle cx={x + 18} cy={134} r={16} fill={blossom ? 'var(--c-tint-pink)' : 'var(--c-tint-mint)'} {...line} />
      {blossom && [[-10, 112], [8, 120], [-20, 132], [20, 128], [2, 104]].map(([dx, dy], i) => <circle key={i} cx={x + dx} cy={dy} r={3} fill="var(--c-blush)" />)}
    </g>
  )
}

/** Chim bay ngang trời */
const Birds = ({ y = 40 }: { y?: number }) => (
  <g className="bd-birds">
    {[[0, 0], [18, 8], [34, -4]].map(([dx, dy], i) => (
      <path key={i} className="bd-bird" style={{ ['--i' as string]: i }} d={`M${dx} ${y + dy} q5 -6 10 0 q5 -6 10 0`} fill="none" {...line} strokeWidth={1.8} />
    ))}
  </g>
)

/** Bướm chập chờn */
const Butterfly = ({ x, y, i = 0, color = 'var(--c-chinese)' }: { x: number; y: number; i?: number; color?: string }) => (
  <g className="bd-fly" style={{ ['--i' as string]: i }}>
    <g transform={`translate(${x} ${y})`}>
      <path className="bd-wing" d="M0 0 Q-9 -9 -10 -2 Q-9 4 0 0 Z M0 0 Q9 -9 10 -2 Q9 4 0 0 Z" fill={color} {...line} strokeWidth={1.2} />
      <path d="M0 -4 L0 4" {...line} strokeWidth={1.6} />
    </g>
  </g>
)

/** Đom đóm: chấm sáng lập loè */
const Fireflies = () => (
  <>
    {[[60, 150], [120, 130], [300, 140], [350, 120], [210, 110], [170, 150]].map(([x, y], i) => (
      <circle key={i} className="bd-firefly" style={{ ['--i' as string]: i }} cx={x} cy={y} r={2.6} fill="var(--c-churro)" />
    ))}
  </>
)

const Ground = ({ fill = 'var(--c-tint-mint)' }: { fill?: string }) => <path d="M-10 182 Q100 174 200 180 Q300 186 410 176 L410 210 L-10 210 Z" fill={fill} {...line} />

const SCENES: Record<Kind, () => ReactNode> = {
  morning: () => (
    <>
      <rect width="400" height="200" fill="var(--c-tint-sky)" />
      <g className="bd-sun"><circle cx="330" cy="50" r="22" fill="var(--c-churro)" {...line} />{[0, 45, 90, 135, 180, 225, 270, 315].map((d) => <path key={d} d="M330 18 v-8" transform={`rotate(${d} 330 50)`} {...line} />)}</g>
      <Cloud x={90} y={60} /><Cloud x={220} y={40} s={0.8} />
      <Birds y={70} />
      <path d="M-10 176 Q60 140 130 170 Q200 130 290 168 Q350 146 410 166 L410 200 L-10 200 Z" fill="var(--c-tint-mint)" {...line} />
    </>
  ),
  park: () => (
    <>
      <rect width="400" height="200" fill="var(--c-tint-sky)" />
      <Cloud x={150} y={50} /><Cloud x={300} y={36} s={0.7} />
      <Ground />
      <Birds y={30} />
      <g className="bd-kite">
        <path d="M300 60 L312 44 L324 60 L312 80 Z" fill="var(--c-chinese)" {...line} />
        <path d="M312 44 L312 80 M300 60 L324 60" {...line} strokeWidth={1.2} />
        <path d="M312 80 Q300 110 318 130 Q330 150 316 176" fill="none" {...line} strokeWidth={1.2} strokeDasharray="3 4" />
      </g>
      <Tree x={30} /><Tree x={370} />
      <Butterfly x={110} y={140} />
      <g {...line} fill="var(--c-spanish)"><rect x="250" y="162" width="56" height="7" rx="3" /><path d="M256 169 v13 M300 169 v13" fill="none" /></g>
    </>
  ),
  garden: () => (
    <>
      <rect width="400" height="200" fill="var(--c-tint-pink)" />
      <Cloud x={200} y={46} s={0.8} />
      <Ground />
      <Tree x={40} blossom /><Tree x={360} blossom />
      <Butterfly x={130} y={120} i={0} color="var(--c-english)" />
      <Butterfly x={280} y={100} i={1} color="var(--c-churro)" />
      <g {...line}>{[[90, 176], [110, 174], [300, 178], [320, 176]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y} v-12`} fill="none" stroke="var(--c-correct)" /><circle cx={x} cy={y - 14} r={4} fill={i % 2 ? 'var(--c-chinese)' : 'var(--c-churro)'} strokeWidth={1.2} /></g>)}</g>
      {[[120, 60], [260, 80], [180, 30], [330, 40], [80, 90]].map(([x, y], i) => (
        <circle key={i} className="bd-petal" style={{ ['--i' as string]: i }} cx={x} cy={y} r={3.5} fill="var(--c-blush)" {...line} strokeWidth={1.2} />
      ))}
    </>
  ),
  beach: () => (
    <>
      <rect width="400" height="200" fill="var(--c-tint-sky)" />
      <g className="bd-sun"><circle cx="70" cy="50" r="18" fill="var(--c-churro)" {...line} /></g>
      <Cloud x={260} y={50} s={0.8} />
      <Birds y={90} />
      <g className="bd-boat" {...line}>
        <path d="M180 146 L214 146 L208 154 L186 154 Z" fill="var(--c-spanish)" />
        <path d="M197 146 L197 120 L212 140 Z" fill="var(--c-bao)" />
      </g>
      <path className="bd-wave" d="M-20 150 Q10 142 40 150 T100 150 T160 150 T220 150 T280 150 T340 150 T400 150 T460 150 L460 170 L-20 170 Z" fill="var(--c-english)" fillOpacity={0.35} {...line} />
      <path d="M-10 168 Q200 160 410 170 L410 210 L-10 210 Z" fill="var(--c-tint-butter)" {...line} />
      <g {...line}><path d="M350 186 L362 120" fill="none" /><path d="M318 128 Q362 96 404 130 Q384 120 362 124 Q340 120 318 128 Z" fill="var(--c-chinese)" /></g>
    </>
  ),
  cafe: () => (
    <>
      <rect width="400" height="200" fill="var(--c-tint-peach)" />
      <g {...line}>
        <rect x="24" y="30" width="96" height="70" rx="8" fill="var(--c-tint-sky)" /><path d="M72 30 v70 M24 65 h96" fill="none" />
        <rect x="280" y="30" width="96" height="70" rx="8" fill="var(--c-tint-sky)" /><path d="M328 30 v70 M280 65 h96" fill="none" />
        <path d="M150 0 v28 M250 0 v28" fill="none" />
        <path d="M138 28 h24 l-4 12 h-16 Z M238 28 h24 l-4 12 h-16 Z" fill="var(--c-churro)" />
      </g>
      <path d="M-10 176 L410 176 L410 210 L-10 210 Z" fill="var(--c-tint-butter)" {...line} />
      <g {...line}><rect x="300" y="140" width="70" height="8" rx="3" fill="var(--c-spanish)" /><path d="M335 148 v30" fill="none" /><path d="M318 140 v-10 h12 v10" fill="var(--c-bao)" /><path d="M342 140 v-8 h10 v8" fill="var(--c-tint-pink)" /></g>
      {[0, 1].map((i) => <path key={i} className="bd-steam" style={{ ['--i' as string]: i }} d={`M${321 + i * 5} 126 q-4 -6 0 -12 q4 -6 0 -12`} fill="none" {...line} strokeWidth={1.6} />)}
      <g {...line}><rect x="40" y="132" width="22" height="44" rx="4" fill="var(--c-tint-mint)" /><path d="M51 132 q-12 -18 -4 -30 q10 8 4 30 q14 -14 20 -6 q-8 12 -20 6" fill="var(--c-correct)" strokeWidth={1.5} /></g>
    </>
  ),
  classroom: () => (
    <>
      <rect width="400" height="200" fill="var(--c-tint-butter)" />
      <g {...line}>
        <rect x="110" y="22" width="180" height="92" rx="8" fill="var(--c-tone-3-light)" fillOpacity={0.55} />
        <rect x="104" y="16" width="192" height="104" rx="10" fill="none" stroke="var(--c-spanish)" strokeWidth={6} />
        <rect x="104" y="16" width="192" height="104" rx="10" fill="none" />
      </g>
      <text x="200" y="62" textAnchor="middle" fontSize="22" fontWeight={700} fill="var(--c-bao)" fontFamily="var(--font-hanzi), serif">你好！</text>
      <text x="200" y="96" textAnchor="middle" fontSize="22" fontWeight={700} fill="var(--c-bao)" fontFamily="var(--font-display), sans-serif">¡Hola!</text>
      <g {...line}><circle cx="345" cy="50" r="20" fill="var(--c-bao)" /><path d="M345 50 v-12" fill="none" /><path className="bd-hand" d="M345 50 l9 5" fill="none" /></g>
      <g {...line} strokeWidth={1.5}>
        <path d="M22 120 h60" fill="none" />
        {[[24, 'var(--c-english)'], [34, 'var(--c-chinese)'], [44, 'var(--c-correct)'], [54, 'var(--c-churro)'], [64, 'var(--c-spanish)']].map(([x, c], i) => (
          <rect key={i} x={x as number} y={i % 2 ? 96 : 100} width={9} height={i % 2 ? 24 : 20} rx={1.5} fill={c as string} />
        ))}
        <path d="M60 60 q8 -10 16 0 q-8 10 -16 0 Z" fill="var(--c-tint-mint)" />
      </g>
      <path d="M-10 176 L410 176 L410 210 L-10 210 Z" fill="var(--c-tint-peach)" {...line} />
    </>
  ),
  sunset: () => (
    <>
      <rect width="400" height="200" fill="var(--c-tint-peach)" />
      <rect width="400" height="90" fill="var(--c-tint-lilac)" />
      <g className="bd-sun"><circle cx="200" cy="150" r="40" fill="var(--c-primary)" fillOpacity={0.7} {...line} /></g>
      <Birds y={60} />
      <path d="M-10 166 Q100 150 200 160 Q300 170 410 156 L410 210 L-10 210 Z" fill="var(--c-tint-pink)" {...line} />
      {[60, 340].map((x) => (
        <g key={x} {...line}>
          <path d={`M${x} 0 v20`} fill="none" />
          <ellipse className="bd-lantern" cx={x} cy={34} rx={12} ry={14} fill="var(--c-wrong)" />
        </g>
      ))}
    </>
  ),
  night: () => (
    <>
      <rect width="400" height="200" fill="var(--c-tint-lilac)" />
      <path d="M318 26 a24 24 0 1 0 22 34 a20 20 0 1 1 -22 -34 Z" fill="var(--c-churro)" {...line} />
      {[[40, 40], [110, 24], [180, 60], [240, 30], [380, 90], [70, 100], [290, 110]].map(([x, y], i) => (
        <path key={i} className="bd-star" style={{ ['--i' as string]: i }} d={`M${x} ${y - 6} L${x + 2} ${y - 2} L${x + 6} ${y} L${x + 2} ${y + 2} L${x} ${y + 6} L${x - 2} ${y + 2} L${x - 6} ${y} L${x - 2} ${y - 2} Z`} fill="var(--c-churro)" {...line} strokeWidth={1.2} />
      ))}
      <path className="bd-shoot" d="M120 20 l-40 14" stroke="var(--c-churro)" strokeWidth={2.5} strokeLinecap="round" />
      <path d="M-10 176 Q120 164 220 174 Q320 182 410 170 L410 210 L-10 210 Z" fill="var(--c-tint-sky)" {...line} />
      <Fireflies />
    </>
  ),
  party: () => (
    <>
      <rect width="400" height="200" fill="var(--c-tint-butter)" />
      <path d="M-10 10 Q100 46 200 14 Q300 46 410 10" fill="none" {...line} />
      {Array.from({ length: 13 }, (_, i) => {
        const x = -4 + i * 32
        const y = 16 + [0, 8, 10, 12, 10, 8][i % 6]
        const colors = ['var(--c-chinese)', 'var(--c-english)', 'var(--c-churro)', 'var(--c-correct)']
        return <path key={i} d={`M${x} ${y} l14 0 l-7 18 Z`} fill={colors[i % 4]} {...line} strokeWidth={1.5} />
      })}
      {[[80, 80], [150, 110], [260, 70], [330, 120], [40, 140], [360, 50]].map(([x, y], i) => (
        <rect key={i} className="bd-confetti" style={{ ['--i' as string]: i }} x={x} y={y} width={6} height={10} rx={1.5} fill={['var(--c-chinese)', 'var(--c-english)', 'var(--c-correct)'][i % 3]} />
      ))}
      <path d="M-10 176 L410 176 L410 210 L-10 210 Z" fill="var(--c-tint-pink)" {...line} />
    </>
  ),
}

export default function Backdrop({ kind }: { kind: Kind }) {
  return (
    <svg className="backdrop" data-backdrop={kind} viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      {SCENES[kind]()}
    </svg>
  )
}

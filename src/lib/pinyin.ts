const V = 'aāáǎàeēéěèiīíǐìoōóǒòuūúǔùüǖǘǚǜ'
const SYLLABLE = new RegExp(
  `((?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[${V}]+(?:ng(?![${V}])|n(?![${V}])|r(?![${V}]))?)`,
  'giu',
)

export const splitPinyin = (text: string) => text.normalize('NFC').split(SYLLABLE).filter(Boolean)

export function toneOf(syllable: string): 0 | 1 | 2 | 3 | 4 {
  const marks = ['̄', '́', '̌', '̀']
  const index = marks.findIndex((mark) => syllable.normalize('NFD').includes(mark))
  return (index + 1) as 0 | 1 | 2 | 3 | 4
}

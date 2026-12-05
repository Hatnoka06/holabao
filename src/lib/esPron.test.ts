import { describe, expect, it } from 'vitest'
import { esReading, syllables } from './esPron'

const split = (w: string) => syllables(w).syls.length

describe('esReading', () => {
  it.each([
    ['hola', 'Ô-la'],
    ['estudiante', 'êx-tu-ĐYAN-tê'],
    ['casa', 'CA-xa'],
    ['gracias', 'GRA-xyax'],
    ['español', 'êx-pa-NHÔL'],
    ['ciudad', 'xyu-ĐAĐ'],
    ['café', 'ca-PHÊ'],
    ['día', 'ĐI-a'],
    ['agua', 'A-goa'],
    ['queso', 'KÊ-xô'],
    ['guitarra', 'ghi-TA-rra'],
    ['llamar', 'da-MAR'],
    ['jugo', 'KHU-gô'],
    ['gente', 'KHÊN-tê'],
    ['perro', 'PÊ-rrô'],
    ['cuando', 'QUAN-đô'],
    ['bueno', 'BUÊ-nô'],
    ['libro', 'LI-brô'],
    ['hoy', 'ÔI'],
  ])('%s → %s', (word, reading) => {
    expect(esReading(word)).toBe(reading)
  })

  it('cụm từ: mạo từ một âm tiết không viết hoa', () => {
    expect(esReading('el libro')).toBe('êl LI-brô')
  })

  it('tách âm tiết theo luật TBN', () => {
    expect(split('país')).toBe(2)
    expect(split('poeta')).toBe(3)
    expect(split('ciudad')).toBe(2)
    expect(split('construir')).toBe(2)
  })
})

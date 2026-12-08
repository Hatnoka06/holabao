/**
 * Tiếng "ting" khi đúng, "bụp" nhẹ khi sai. Tự tổng hợp bằng Web Audio, không cần file.
 * Bật/tắt bằng holabao.sound ('on' | 'off'), mặc định bật.
 */
import { read } from '../storage'

export const SOUND_KEY = 'holabao.sound'
export const soundOn = () => read(SOUND_KEY) !== 'off'

let ctx: AudioContext | undefined

function audio(): AudioContext | undefined {
  try {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return undefined
    ctx ??= new Ctor()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return undefined
  }
}

/** Một nốt ngắn: tần số, lúc bắt đầu (giây), độ dài, kiểu sóng, độ to */
function note(ac: AudioContext, freq: number, at: number, length: number, type: OscillatorType, volume: number, slideTo?: number) {
  const t = ac.currentTime + at
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + length)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
  osc.connect(gain).connect(ac.destination)
  osc.start(t)
  osc.stop(t + length + 0.02)
}

export function playAnswer(correct: boolean, force = false) {
  if (!force && !soundOn()) return
  const ac = audio()
  if (!ac) return
  if (correct) {
    // hai nốt đi lên, sáng: Đô – Mi cao
    note(ac, 1046.5, 0, 0.16, 'sine', 0.18)
    note(ac, 1318.5, 0.09, 0.28, 'sine', 0.16)
    note(ac, 2637, 0.09, 0.18, 'triangle', 0.03)
  } else {
    // hai nốt trầm đi xuống, mềm, không chói
    note(ac, 330, 0, 0.16, 'triangle', 0.16, 300)
    note(ac, 247, 0.13, 0.26, 'triangle', 0.15, 220)
  }
}

/** iPhone/iPad chỉ cho phát tiếng sau lần chạm đầu: mở khóa âm thanh ngay lần chạm đó */
export function unlockSound() {
  const once = () => {
    const ac = audio()
    if (ac) {
      const buffer = ac.createBuffer(1, 1, 22050)
      const src = ac.createBufferSource()
      src.buffer = buffer
      src.connect(ac.destination)
      src.start(0)
    }
    window.removeEventListener('pointerdown', once)
    window.removeEventListener('keydown', once)
  }
  window.addEventListener('pointerdown', once)
  window.addEventListener('keydown', once)
}

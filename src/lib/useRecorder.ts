import { useEffect, useRef, useState } from 'react'

type Recognition = {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  continuous: boolean
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}

const Recognizer = (): (new () => Recognition) | undefined => {
  const w = globalThis as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}

/** Trình duyệt có chấm được giọng nói không (Chrome, Edge, Safari mới) */
export const canRecognize = () => !!Recognizer()

export type RecorderState = 'idle' | 'recording' | 'denied' | 'missing'

/**
 * Ghi âm giọng người học để nghe lại, đồng thời (nếu có) cho máy nhận dạng câu nói.
 * Mọi âm thanh chỉ nằm trong máy, không gửi lên Supabase.
 */
export function useRecorder(lang: string) {
  const [state, setState] = useState<RecorderState>('idle')
  const [audio, setAudio] = useState<string>()
  const [heard, setHeard] = useState<string[]>()
  const recorder = useRef<MediaRecorder>(undefined)
  const recognition = useRef<Recognition>(undefined)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const reset = () => {
    setAudio((old) => {
      if (old) URL.revokeObjectURL(old)
      return undefined
    })
    setHeard(undefined)
  }

  const stop = () => {
    clearTimeout(timer.current)
    if (recorder.current?.state === 'recording') recorder.current.stop()
    recognition.current?.stop()
  }

  const start = async () => {
    reset()
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return setState('missing')
    let stream: MediaStream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch {
      return setState('denied')
    }
    const chunks: Blob[] = []
    const rec = new MediaRecorder(stream)
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data)
    rec.onstop = () => {
      stream.getTracks().forEach((t) => t.stop())
      setAudio(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })))
      setState('idle')
    }
    recorder.current = rec
    rec.start()
    setState('recording')
    // Câu luyện ngắn: tự dừng sau 15 giây
    timer.current = setTimeout(stop, 15_000)

    const Make = Recognizer()
    if (Make) {
      const r = new Make()
      r.lang = lang
      r.interimResults = false
      r.continuous = false
      r.maxAlternatives = 3
      r.onresult = (e) => {
        const alternatives = Array.from(e.results).flatMap((res) => Array.from(res).map((a) => a.transcript))
        setHeard(alternatives.length ? alternatives : [''])
      }
      // Không nghe ra gì cũng báo, để giao diện thôi chờ
      r.onerror = r.onend = () => setHeard((h) => h ?? [''])
      recognition.current = r
      try {
        r.start()
      } catch {
        recognition.current = undefined
      }
    }
  }

  useEffect(() => () => {
    clearTimeout(timer.current)
    recognition.current?.abort()
    if (recorder.current?.state === 'recording') recorder.current.stop()
  }, [])

  const play = () => audio && void new Audio(audio).play()
  return { state, audio, heard, start, stop, play, reset }
}

import { useEffect, useRef } from 'react'
import { playAnswer } from './sfx'

/** Phát tiếng đúng/sai một lần khi khung kết quả hiện ra */
export function useAnswerSound(correct: boolean) {
  const played = useRef(false)
  useEffect(() => {
    if (played.current) return
    played.current = true
    playAnswer(correct)
  }, [correct])
}

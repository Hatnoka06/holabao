import { createEmptyCard, fsrs, Rating, type Card, type Grade } from 'ts-fsrs'

export type Answer = 'again' | 'hard' | 'good' | 'easy'

const GRADES: Record<Answer, Grade> = { again: Rating.Again, hard: Rating.Hard, good: Rating.Good, easy: Rating.Easy }
const scheduler = fsrs({ request_retention: 0.9 })

export const newCard = (now = new Date()): Card => createEmptyCard(now)

export const rate = (card: Card, answer: Answer, now = new Date()): Card => scheduler.next(card, now, GRADES[answer]).card

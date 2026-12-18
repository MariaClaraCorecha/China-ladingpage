export interface QuizOption {
  id: string
  label: string
}

export interface QuizQuestion {
  prompt: string
  options: readonly QuizOption[]
  correctOptionId: string
  explanation: string
}

export interface Track {
  title: string
  originalTitle: string
  src: string
  context: string
}

export type QuizStatus = 'unanswered' | 'wrong' | 'correct'

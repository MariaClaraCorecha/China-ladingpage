import { useState } from 'react'
import type { QuizQuestion, QuizStatus } from '../music.types'

export function useQuiz(question: QuizQuestion) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [status, setStatus] = useState<QuizStatus>('unanswered')

  /** Registra a resposta e retorna se ela está correta. */
  const answer = (optionId: string): boolean => {
    const isCorrect = optionId === question.correctOptionId
    setSelectedId(optionId)
    setStatus(isCorrect ? 'correct' : 'wrong')
    return isCorrect
  }

  return { selectedId, status, answer }
}

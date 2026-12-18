import type { QuizQuestion as Question, QuizStatus } from '../music.types'
import styles from './QuizQuestion.module.css'

interface QuizQuestionProps {
  question: Question
  selectedId: string | null
  status: QuizStatus
  onAnswer: (optionId: string) => void
}

export function QuizQuestion({ question, selectedId, status, onAnswer }: QuizQuestionProps) {
  const isLocked = status === 'correct'

  const optionState = (optionId: string) => {
    if (optionId !== selectedId) return undefined
    return status === 'correct' ? styles.correct : styles.wrong
  }

  return (
    <fieldset className={styles.quiz} disabled={isLocked}>
      <legend className={styles.prompt}>{question.prompt}</legend>

      <div className={styles.options}>
        {question.options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={[styles.option, optionState(option.id)].filter(Boolean).join(' ')}
            aria-pressed={option.id === selectedId}
            onClick={() => onAnswer(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <p className={styles.feedback} role="status" aria-live="polite">
        {status === 'wrong' && 'Não foi dessa vez. Dica: reveja a linha do tempo da seção História e tente de novo!'}
        {status === 'correct' && question.explanation}
      </p>
    </fieldset>
  )
}

import { Section } from '@/components/ui'
import { AudioPlayer } from './components/AudioPlayer'
import { QuizQuestion } from './components/QuizQuestion'
import { useAudioPlayer } from './hooks/useAudioPlayer'
import { useQuiz } from './hooks/useQuiz'
import { MUSIC_QUESTION, TRACK } from './music.data'
import styles from './Music.module.css'

interface MusicProps {
  id: string
}

export function Music({ id }: MusicProps) {
  const quiz = useQuiz(MUSIC_QUESTION)
  const player = useAudioPlayer(TRACK.src)

  const handleAnswer = (optionId: string) => {
    // play() precisa ser chamado dentro do clique para o navegador permitir o áudio
    if (quiz.answer(optionId)) player.play()
  }

  const isUnlocked = quiz.status === 'correct'

  return (
    <Section
      id={id}
      variant="dark"
      eyebrow="Quiz"
      title="Você prestou atenção na viagem?"
      description="Agora que você conheceu um pouco da China, teste seus conhecimentos com esta pergunta."
    >
      <div className={styles.card}>
        <QuizQuestion
          question={MUSIC_QUESTION}
          selectedId={quiz.selectedId}
          status={quiz.status}
          onAnswer={handleAnswer}
        />

        {isUnlocked && (
          <div className={styles.reward}>
            <p className={styles.surprise}>Surpresa! Como prêmio, ouça uma canção histórica chinesa.</p>
            <AudioPlayer
              track={TRACK}
              isPlaying={player.isPlaying}
              currentTime={player.currentTime}
              duration={player.duration}
              onToggle={player.toggle}
              onSeek={player.seek}
            />
            <p className={styles.context}>{TRACK.context}</p>
          </div>
        )}
      </div>
    </Section>
  )
}

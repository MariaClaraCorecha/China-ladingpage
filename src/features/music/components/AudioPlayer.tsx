import type { ChangeEvent } from 'react'
import type { Track } from '../music.types'
import styles from './AudioPlayer.module.css'

interface AudioPlayerProps {
  track: Track
  isPlaying: boolean
  currentTime: number
  duration: number
  onToggle: () => void
  onSeek: (time: number) => void
}

function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  const rest = Math.floor(seconds % 60)
  return `${minutes}:${rest.toString().padStart(2, '0')}`
}

export function AudioPlayer({ track, isPlaying, currentTime, duration, onToggle, onSeek }: AudioPlayerProps) {
  const handleSeek = (event: ChangeEvent<HTMLInputElement>) => onSeek(Number(event.target.value))

  return (
    <div className={styles.player}>
      <button
        type="button"
        className={styles.toggle}
        aria-label={isPlaying ? 'Pausar música' : 'Tocar música'}
        onClick={onToggle}
      >
        <span aria-hidden="true">{isPlaying ? '❚❚' : '▶'}</span>
      </button>

      <div className={styles.info}>
        <p className={styles.title}>
          {track.title}
          {isPlaying && (
            <span className={styles.equalizer} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          )}
        </p>
        <p className={styles.original}>{track.originalTitle}</p>

        <div className={styles.progress}>
          <span>{formatTime(currentTime)}</span>
          <input
            type="range"
            className={styles.range}
            min={0}
            max={duration || 0}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            aria-label="Posição da música"
          />
          <span>{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  )
}

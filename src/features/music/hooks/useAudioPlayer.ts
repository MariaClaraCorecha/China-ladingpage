import { useEffect, useRef, useState } from 'react'

const DEFAULT_VOLUME = 0.6

export function useAudioPlayer(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    const audio = new Audio(src)
    audio.preload = 'metadata'
    audio.volume = DEFAULT_VOLUME
    audioRef.current = audio

    const syncTime = () => setCurrentTime(audio.currentTime)
    const syncDuration = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)
    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)

    audio.addEventListener('timeupdate', syncTime)
    audio.addEventListener('loadedmetadata', syncDuration)
    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('ended', handlePause)

    return () => {
      audio.pause()
      audio.removeEventListener('timeupdate', syncTime)
      audio.removeEventListener('loadedmetadata', syncDuration)
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('ended', handlePause)
      audioRef.current = null
    }
  }, [src])

  /** Deve ser chamado dentro de um evento do usuário (clique) por causa das políticas de autoplay. */
  const play = () => {
    audioRef.current?.play().catch(() => setIsPlaying(false))
  }

  const pause = () => audioRef.current?.pause()

  const toggle = () => (isPlaying ? pause() : play())

  const seek = (time: number) => {
    if (audioRef.current) audioRef.current.currentTime = time
  }

  return { isPlaying, currentTime, duration, play, pause, toggle, seek }
}

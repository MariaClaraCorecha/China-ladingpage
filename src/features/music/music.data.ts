import trackSrc from '@/assets/audio/red-sun-in-the-sky.mp3'
import type { QuizQuestion, Track } from './music.types'

export const MUSIC_QUESTION: QuizQuestion = {
  prompt: 'Quem proclamou a fundação da República Popular da China, em 1949?',
  options: [
    { id: 'sun-yat-sen', label: 'Sun Yat-sen' },
    { id: 'mao-zedong', label: 'Mao Zedong' },
    { id: 'deng-xiaoping', label: 'Deng Xiaoping' },
    { id: 'qin-shi-huang', label: 'Qin Shi Huang' },
  ],
  correctOptionId: 'mao-zedong',
  explanation:
    'Isso mesmo! Em 1º de outubro de 1949, Mao Zedong proclamou a República Popular da China na Praça da Paz Celestial, em Pequim.',
}

export const TRACK: Track = {
  title: 'O Sol no Céu é Vermelho',
  originalTitle: '天上太阳红彤彤 · Tiānshàng tàiyáng hóng tóngtóng',
  src: trackSrc,
  context:
    'Canção de exaltação a Mao Zedong, típica da época da Revolução Cultural (1966–1976), quando a música era usada como ferramenta de propaganda política. Ela é apresentada aqui como documento histórico.',
}

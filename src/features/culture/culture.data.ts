import { IMAGES } from '@/assets/images'
import type { CulturalAspect } from './culture.types'

export const CULTURAL_ASPECTS: readonly CulturalAspect[] = [
  {
    title: 'Festa da Primavera',
    description:
      'O Ano Novo Chinês segue o calendário lunissolar. Famílias se reúnem, trocam envelopes vermelhos (hongbao) e celebram com fogos e dança do leão.',
    image: { ...IMAGES.culture.newYear, alt: 'Dança do leão em celebração do Ano Novo Chinês' },
  },
  {
    title: 'Caligrafia',
    description:
      'Considerada uma das artes mais elevadas, usa pincel, tinta nanquim e papel de arroz. Cada traço expressa o caráter de quem escreve.',
    image: { ...IMAGES.culture.calligraphy, alt: 'Pincel de caligrafia chinesa apoiado em um descanso de porcelana' },
  },
  {
    title: 'Filosofias',
    description:
      'Confucionismo, Taoismo e Budismo convivem há séculos e influenciam valores como respeito aos mais velhos, harmonia e equilíbrio.',
    image: { ...IMAGES.culture.philosophy, alt: 'Telhados do Templo de Confúcio em Qufu' },
  },
  {
    title: 'Cultura do chá',
    description:
      'A China é o berço do chá. Variedades como o verde Longjing, o oolong e o pu-erh fazem parte do cotidiano e de cerimônias tradicionais.',
    image: { ...IMAGES.culture.tea, alt: 'Mulher preparando chá no estilo gongfu em uma casa de chá de Xangai' },
  },
  {
    title: 'Ópera de Pequim',
    description:
      'Combina música, canto, mímica, acrobacia e maquiagens marcantes, em que cada cor indica a personalidade do personagem.',
    image: { ...IMAGES.culture.opera, alt: 'Artista de ópera de Pequim com maquiagem e figurino tradicionais' },
  },
  {
    title: 'Artes marciais',
    description:
      'Do Kung Fu do Templo Shaolin ao Tai Chi praticado nos parques pela manhã, as artes marciais unem corpo, mente e tradição.',
    image: { ...IMAGES.culture.martialArts, alt: 'Grupo praticando tai chi em um parque de Chengdu' },
  },
  {
    title: 'Festival do Meio-Outono',
    description:
      'Celebrado na lua cheia do 8º mês lunar, quando as famílias contemplam a lua e compartilham bolos da lua (yuebing).',
    image: { ...IMAGES.culture.midAutumn, alt: 'Bolo da lua com desenhos em relevo' },
  },
  {
    title: 'Diversidade étnica',
    description:
      'O país reconhece 56 grupos étnicos. O mandarim padrão (putonghua) é a língua oficial, mas há muitos outros idiomas e dialetos, como o cantonês.',
    image: { ...IMAGES.culture.ethnic, alt: 'Torre do tambor da etnia Dong, em Guizhou, durante uma celebração' },
  },
]

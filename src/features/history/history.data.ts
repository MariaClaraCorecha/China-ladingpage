import { IMAGES } from '@/assets/images'
import type { HistoricalPeriod } from './history.types'

export const HISTORICAL_PERIODS: readonly HistoricalPeriod[] = [
  {
    name: 'Dinastia Shang',
    period: 'c. 1600 – 1046 a.C.',
    highlight: 'Primeiros registros de escrita chinesa, gravados em ossos oraculares e cascos de tartaruga.',
    image: { ...IMAGES.history.shang, alt: 'Fragmento de osso oracular com inscrições da dinastia Shang' },
  },
  {
    name: 'Dinastia Zhou',
    period: '1046 – 256 a.C.',
    highlight: 'Época de Confúcio e Laozi, cujas ideias moldaram a filosofia e a sociedade chinesas.',
    image: { ...IMAGES.history.zhou, alt: 'Retrato tradicional de Confúcio' },
  },
  {
    name: 'Dinastia Qin',
    period: '221 – 206 a.C.',
    highlight: 'Qin Shi Huang unifica a China, padroniza escrita, moedas e medidas. Origem do Exército de Terracota.',
    image: { ...IMAGES.history.qin, alt: 'Fileiras de guerreiros do Exército de Terracota em Xi’an' },
  },
  {
    name: 'Dinastia Han',
    period: '206 a.C. – 220 d.C.',
    highlight: 'Abertura da Rota da Seda e invenção do papel. A etnia majoritária até hoje se chama "Han".',
    image: { ...IMAGES.history.han, alt: 'Escultura de cerâmica de cavalo e carroça da dinastia Han' },
  },
  {
    name: 'Dinastia Tang',
    period: '618 – 907',
    highlight: 'Considerada a era de ouro da poesia, das artes e do comércio internacional.',
    image: { ...IMAGES.history.tang, alt: 'Cavalo de cerâmica sancai, de esmalte em três cores, da dinastia Tang' },
  },
  {
    name: 'Dinastia Song',
    period: '960 – 1279',
    highlight: 'Difusão da pólvora, da bússola na navegação, da impressão com tipos móveis e do papel-moeda.',
    image: { ...IMAGES.history.song, alt: 'Prato de porcelana celadon Ru da dinastia Song do Norte' },
  },
  {
    name: 'Dinastia Yuan',
    period: '1271 – 1368',
    highlight: 'Governo mongol fundado por Kublai Khan. Período da visita de Marco Polo.',
    image: { ...IMAGES.history.yuan, alt: 'Retrato imperial de Kublai Khan' },
  },
  {
    name: 'Dinastia Ming',
    period: '1368 – 1644',
    highlight: 'Construção da Cidade Proibida, ampliação da Grande Muralha e viagens marítimas de Zheng He.',
    image: { ...IMAGES.history.ming, alt: 'Vista da Cidade Proibida ao pôr do sol' },
  },
  {
    name: 'Dinastia Qing',
    period: '1644 – 1912',
    highlight: 'Última dinastia imperial, de origem manchu. Termina com a Revolução de 1911.',
    image: { ...IMAGES.history.qing, alt: 'Colina da Longevidade no Palácio de Verão, em Pequim' },
  },
  {
    name: 'República da China',
    period: '1912 – 1949',
    highlight: 'Fim do império, guerra contra o Japão e guerra civil entre nacionalistas e comunistas.',
    image: { ...IMAGES.history.roc, alt: 'Retrato de Sun Yat-sen, fundador da República da China' },
  },
  {
    name: 'República Popular da China',
    period: '1949 – hoje',
    highlight:
      'Em 1º de outubro de 1949, Mao Zedong proclama a fundação da República Popular da China na Praça da Paz Celestial, em Pequim. A partir de 1978, as reformas de Deng Xiaoping abrem a economia.',
    image: { ...IMAGES.history.prc, alt: 'Portão Tiananmen, em Pequim' },
  },
]

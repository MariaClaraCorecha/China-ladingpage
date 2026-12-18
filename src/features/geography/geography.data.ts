import type { Stat } from '@/components/ui'
import type { GeographicRegion } from './geography.types'

export const GEOGRAPHY_STATS: readonly Stat[] = [
  { label: 'Área total', value: '≈ 9,6 mi km²' },
  { label: 'População', value: '≈ 1,4 bilhão' },
  { label: 'Capital', value: 'Pequim' },
  { label: 'Países vizinhos', value: '14' },
  { label: 'Ponto mais alto', value: 'Everest, 8.849 m' },
  { label: 'Maior rio', value: 'Yangtzé, ≈ 6.300 km' },
]

export const GEOGRAPHIC_REGIONS: readonly GeographicRegion[] = [
  {
    name: 'Planalto Tibetano',
    icon: '🏔️',
    description:
      'O "teto do mundo", com altitude média acima de 4.000 m. Ali nascem o Yangtzé, o Rio Amarelo e o Mekong.',
  },
  {
    name: 'Desertos do Noroeste',
    icon: '🏜️',
    description: 'Os desertos de Gobi e Taklamakan dominam Xinjiang e a Mongólia Interior, cortados pela antiga Rota da Seda.',
  },
  {
    name: 'Planície do Norte',
    icon: '🌾',
    description: 'Formada pelos sedimentos do Rio Amarelo, é o berço da civilização chinesa e grande região agrícola.',
  },
  {
    name: 'Bacia de Sichuan',
    icon: '🐼',
    description: 'Região fértil cercada por montanhas, lar dos pandas-gigantes e de uma culinária famosa pela pimenta.',
  },
  {
    name: 'Sul cárstico',
    icon: '⛰️',
    description: 'Paisagens de montanhas de calcário em Guilin e Yunnan, retratadas em pinturas tradicionais.',
  },
  {
    name: 'Litoral leste',
    icon: '🌊',
    description: 'Cerca de 14.000 km de costa continental, onde ficam metrópoles como Xangai, Shenzhen e Hong Kong.',
  },
]

export const GEOGRAPHY_NOTE =
  'Administrativamente, o país se organiza em 22 províncias, 5 regiões autônomas, 4 municipalidades e 2 regiões administrativas especiais (Hong Kong e Macau). Apesar da extensão, todo o país usa um único fuso horário (UTC+8).'

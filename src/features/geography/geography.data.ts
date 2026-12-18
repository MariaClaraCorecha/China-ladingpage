import { IMAGES } from '@/assets/images'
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
    description:
      'O "teto do mundo", com altitude média acima de 4.000 m. Ali nascem o Yangtzé, o Rio Amarelo e o Mekong.',
    image: { ...IMAGES.geography.tibet, alt: 'Montanhas e planícies áridas do Planalto Tibetano' },
  },
  {
    name: 'Desertos do Noroeste',
    description: 'Os desertos de Gobi e Taklamakan dominam Xinjiang e a Mongólia Interior, cortados pela antiga Rota da Seda.',
    image: { ...IMAGES.geography.desert, alt: 'Dunas de areia do deserto de Taklamakan' },
  },
  {
    name: 'Rio Amarelo',
    description:
      'O "rio-mãe" da China carrega tanto sedimento que formou a Planície do Norte, berço da civilização chinesa e grande região agrícola.',
    image: { ...IMAGES.geography.yellowRiver, alt: 'Águas barrentas da Cachoeira de Hukou, no Rio Amarelo' },
  },
  {
    name: 'Bacia de Sichuan',
    description: 'Região fértil cercada por montanhas, lar dos pandas-gigantes e de uma culinária famosa pela pimenta.',
    image: { ...IMAGES.geography.sichuan, alt: 'Panda-gigante caminhando em um recinto em Chengdu' },
  },
  {
    name: 'Sul cárstico',
    description: 'Paisagens de montanhas de calcário em Guilin e Yunnan, retratadas em pinturas tradicionais.',
    image: { ...IMAGES.geography.karst, alt: 'Montanhas de calcário às margens do Rio Li, em Yangshuo' },
  },
  {
    name: 'Litoral leste',
    description: 'Cerca de 14.000 km de costa continental, onde ficam metrópoles como Xangai, Shenzhen e Hong Kong.',
    image: { ...IMAGES.geography.coast, alt: 'Arranha-céus de Pudong, em Xangai, vistos do rio Huangpu' },
  },
]

export const GEOGRAPHY_NOTE =
  'Administrativamente, o país se organiza em 22 províncias, 5 regiões autônomas, 4 municipalidades e 2 regiões administrativas especiais (Hong Kong e Macau). Apesar da extensão, todo o país usa um único fuso horário (UTC+8).'

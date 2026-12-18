import { IMAGES } from '@/assets/images'
import type { Dish } from './food.types'

export const DISHES: readonly Dish[] = [
  {
    id: 'peking-duck',
    name: 'Pato laqueado',
    originalName: '北京烤鸭 · Běijīng kǎoyā',
    cuisine: 'Pequim',
    description: 'Pato assado de pele crocante, servido fatiado com panquecas finas, cebolinha e molho hoisin.',
    image: { ...IMAGES.food.pekingDuck, alt: 'Prato de pato laqueado fatiado com pepino e cebolinha ao fundo' },
  },
  {
    id: 'har-gow',
    name: 'Har gow (dim sum)',
    originalName: '虾饺 · xiājiǎo',
    cuisine: 'Cantonesa',
    description: 'O clássico do dim sum: pastéis de camarão com massa translúcida, cozidos no vapor e servidos com chá.',
    image: { ...IMAGES.food.dimSum, alt: 'Três pastéis har gow translúcidos em um cesto de bambu' },
  },
  {
    id: 'mapo-tofu',
    name: 'Mapo tofu',
    originalName: '麻婆豆腐 · mápó dòufu',
    cuisine: 'Sichuan',
    description: 'Tofu em molho picante de pasta de feijão e pimenta de Sichuan, que provoca dormência na boca (málà).',
    image: { ...IMAGES.food.mapoTofu, alt: 'Mapo tofu vermelho e picante servido em uma panela de barro' },
  },
  {
    id: 'hot-pot',
    name: 'Hot pot',
    originalName: '火锅 · huǒguō',
    cuisine: 'Sichuan',
    description: 'Panela de caldo fervente no centro da mesa, onde cada um cozinha carnes, legumes e massas.',
    image: { ...IMAGES.food.hotPot, alt: 'Panela de hot pot com caldo vermelho apimentado' },
  },
  {
    id: 'xiaolongbao',
    name: 'Xiaolongbao',
    originalName: '小笼包 · xiǎolóngbāo',
    cuisine: 'Jiangnan',
    description: 'Pãezinhos no vapor recheados com carne e caldo quente, típicos de Xangai e arredores.',
    image: { ...IMAGES.food.xiaolongbao, alt: 'Xiaolongbao com pregas delicadas em um cesto de vapor' },
  },
  {
    id: 'lamian',
    name: 'Lamian de Lanzhou',
    originalName: '兰州拉面 · Lánzhōu lāmiàn',
    cuisine: 'Noroeste',
    description: 'Macarrão puxado à mão, servido em caldo de carne bovina com rabanete, coentro e óleo de pimenta.',
    image: { ...IMAGES.food.lamian, alt: 'Macarrão sendo erguido com hashis de uma tigela de caldo de carne com pimenta' },
  },
  {
    id: 'jiaozi',
    name: 'Jiaozi',
    originalName: '饺子 · jiǎozi',
    cuisine: 'Nacional',
    description: 'Pastéis cozidos recheados de carne e legumes, presença obrigatória na ceia do Ano Novo no norte.',
    image: { ...IMAGES.food.jiaozi, alt: 'Jiaozi crus e enfileirados sobre uma bandeja de vapor' },
  },
  {
    id: 'char-siu',
    name: 'Char siu',
    originalName: '叉烧 · chāshāo',
    cuisine: 'Cantonesa',
    description: 'Carne de porco assada e glaceada com mel e molho agridoce, de cor avermelhada característica.',
    image: { ...IMAGES.food.charSiu, alt: 'Fatias de char siu, porco assado avermelhado e brilhante' },
  },
]

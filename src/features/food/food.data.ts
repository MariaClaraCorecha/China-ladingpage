import type { Dish } from './food.types'

export const DISHES: readonly Dish[] = [
  {
    name: 'Pato laqueado',
    originalName: '北京烤鸭 · Běijīng kǎoyā',
    cuisine: 'Pequim',
    icon: '🦆',
    description: 'Pato assado de pele crocante, servido fatiado com panquecas finas, cebolinha e molho hoisin.',
  },
  {
    name: 'Dim sum',
    originalName: '点心 · diǎnxin',
    cuisine: 'Cantonesa',
    icon: '🥟',
    description: 'Pequenas porções cozidas no vapor ou fritas, servidas com chá no tradicional "yum cha".',
  },
  {
    name: 'Mapo tofu',
    originalName: '麻婆豆腐 · mápó dòufu',
    cuisine: 'Sichuan',
    icon: '🌶️',
    description: 'Tofu em molho picante de pasta de feijão e pimenta de Sichuan, que provoca dormência na boca (málà).',
  },
  {
    name: 'Hot pot',
    originalName: '火锅 · huǒguō',
    cuisine: 'Sichuan',
    icon: '🍲',
    description: 'Panela de caldo fervente no centro da mesa, onde cada um cozinha carnes, legumes e massas.',
  },
  {
    name: 'Xiaolongbao',
    originalName: '小笼包 · xiǎolóngbāo',
    cuisine: 'Jiangnan',
    icon: '🥢',
    description: 'Pãezinhos no vapor recheados com carne e caldo quente, típicos de Xangai e arredores.',
  },
  {
    name: 'Lamian de Lanzhou',
    originalName: '兰州拉面 · Lánzhōu lāmiàn',
    cuisine: 'Noroeste',
    icon: '🍜',
    description: 'Macarrão puxado à mão, servido em caldo de carne bovina com rabanete, coentro e óleo de pimenta.',
  },
  {
    name: 'Jiaozi',
    originalName: '饺子 · jiǎozi',
    cuisine: 'Nacional',
    icon: '🥟',
    description: 'Pastéis cozidos recheados de carne e legumes, presença obrigatória na ceia do Ano Novo no norte.',
  },
  {
    name: 'Char siu',
    originalName: '叉烧 · chāshāo',
    cuisine: 'Cantonesa',
    icon: '🍖',
    description: 'Carne de porco assada e glaceada com mel e molho agridoce, de cor avermelhada característica.',
  },
]

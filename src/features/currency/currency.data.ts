import type { Stat } from '@/components/ui'
import type { CurrencyFact } from './currency.types'

export const CURRENCY_STATS: readonly Stat[] = [
  { label: 'Nome oficial', value: 'Renminbi' },
  { label: 'Unidade', value: 'Yuan (元)' },
  { label: 'Código ISO', value: 'CNY' },
  { label: 'Símbolo', value: '¥' },
]

export const BANKNOTES: readonly number[] = [1, 5, 10, 20, 50, 100]

export const CURRENCY_FACTS: readonly CurrencyFact[] = [
  {
    title: 'Divisões',
    icon: '🪙',
    description: '1 yuan equivale a 10 jiao (角) ou 100 fen (分). No dia a dia, o yuan também é chamado de "kuai" (块).',
  },
  {
    title: 'Banco central',
    icon: '🏦',
    description: 'O Renminbi ("moeda do povo") é emitido pelo Banco Popular da China, criado em 1948.',
  },
  {
    title: 'Pioneira do papel-moeda',
    icon: '📜',
    description: 'Durante a dinastia Song, no século XI, a China emitiu o "jiaozi", uma das primeiras cédulas de papel do mundo.',
  },
  {
    title: 'Pagamentos por celular',
    icon: '📱',
    description:
      'Alipay e WeChat Pay dominam o comércio, até em barracas de rua, por meio de QR codes. O país também testa o yuan digital (e-CNY).',
  },
]

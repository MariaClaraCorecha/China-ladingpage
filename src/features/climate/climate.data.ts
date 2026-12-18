import type { ClimateZone, TravelSeason } from './climate.types'

export const CLIMATE_ZONES: readonly ClimateZone[] = [
  {
    region: 'Nordeste',
    type: 'Continental frio',
    icon: '❄️',
    example: 'Harbin',
    description: 'Invernos longos e rigorosos, frequentemente abaixo de −20 °C. Sede do famoso Festival de Gelo e Neve.',
  },
  {
    region: 'Norte',
    type: 'Temperado de monção',
    icon: '🍂',
    example: 'Pequim',
    description: 'Verões quentes e chuvosos, invernos frios e secos. Primavera com ventos e tempestades de areia ocasionais.',
  },
  {
    region: 'Sul',
    type: 'Subtropical úmido',
    icon: '🌧️',
    example: 'Guangzhou',
    description: 'Quente e úmido boa parte do ano, com estação chuvosa no verão e risco de tufões no litoral.',
  },
  {
    region: 'Tibete',
    type: 'Alpino',
    icon: '🏔️',
    example: 'Lhasa',
    description: 'Ar rarefeito, sol intenso e grande variação de temperatura entre o dia e a noite.',
  },
  {
    region: 'Noroeste',
    type: 'Árido',
    icon: '☀️',
    example: 'Turpan',
    description: 'Pouquíssima chuva e extremos térmicos: a Depressão de Turpan é um dos lugares mais quentes do país.',
  },
  {
    region: 'Hainan',
    type: 'Tropical',
    icon: '🌴',
    example: 'Sanya',
    description: 'Calor o ano todo e praias de águas quentes, o destino de inverno favorito dos chineses.',
  },
]

export const TRAVEL_SEASONS: readonly TravelSeason[] = [
  { season: 'Primavera', months: 'abr – mai', recommendation: 'Ótima época: temperaturas agradáveis em quase todo o país.' },
  { season: 'Verão', months: 'jun – ago', recommendation: 'Quente e chuvoso. Bom para o Tibete e o nordeste.' },
  { season: 'Outono', months: 'set – out', recommendation: 'A melhor época: céu limpo e clima ameno. Evite a semana de 1º de outubro.' },
  { season: 'Inverno', months: 'dez – fev', recommendation: 'Frio no norte, ameno no sul. Ideal para Harbin e Hainan.' },
]

import { IMAGES } from '@/assets/images'
import type { ClimateZone, TravelSeason } from './climate.types'

export const CLIMATE_ZONES: readonly ClimateZone[] = [
  {
    region: 'Nordeste',
    type: 'Continental frio',
    example: 'Harbin',
    description: 'Invernos longos e rigorosos, frequentemente abaixo de −20 °C. Sede do famoso Festival de Gelo e Neve.',
    image: { ...IMAGES.climate.harbin, alt: 'Torre de gelo iluminada no Festival de Gelo e Neve de Harbin' },
  },
  {
    region: 'Norte',
    type: 'Temperado de monção',
    example: 'Pequim',
    description: 'Verões quentes e chuvosos, invernos frios e secos. Primavera com ventos e tempestades de areia ocasionais.',
    image: { ...IMAGES.climate.beijing, alt: 'Avenida arborizada com folhas amarelas de outono em Pequim' },
  },
  {
    region: 'Sul',
    type: 'Subtropical úmido',
    example: 'Guangzhou',
    description: 'Quente e úmido boa parte do ano, com estação chuvosa no verão e risco de tufões no litoral.',
    image: { ...IMAGES.climate.guangzhou, alt: 'Vista de Guangzhou com a Torre de Cantão sob céu azul' },
  },
  {
    region: 'Tibete',
    type: 'Alpino',
    example: 'Lhasa',
    description: 'Ar rarefeito, sol intenso e grande variação de temperatura entre o dia e a noite.',
    image: { ...IMAGES.climate.lhasa, alt: 'Palácio de Potala, em Lhasa, com montanhas ao fundo' },
  },
  {
    region: 'Noroeste',
    type: 'Árido',
    example: 'Turpan',
    description: 'Pouquíssima chuva e extremos térmicos: a Depressão de Turpan é um dos lugares mais quentes do país.',
    image: { ...IMAGES.climate.turpan, alt: 'Encostas avermelhadas das Montanhas Flamejantes, em Turpan' },
  },
  {
    region: 'Hainan',
    type: 'Tropical',
    example: 'Sanya',
    description: 'Calor o ano todo e praias de águas quentes, o destino de inverno favorito dos chineses.',
    image: { ...IMAGES.climate.sanya, alt: 'Praia de Sanya, na ilha tropical de Hainan' },
  },
]

export const TRAVEL_SEASONS: readonly TravelSeason[] = [
  { season: 'Primavera', months: 'abr – mai', recommendation: 'Ótima época: temperaturas agradáveis em quase todo o país.' },
  { season: 'Verão', months: 'jun – ago', recommendation: 'Quente e chuvoso. Bom para o Tibete e o nordeste.' },
  { season: 'Outono', months: 'set – out', recommendation: 'A melhor época: céu limpo e clima ameno. Evite a semana de 1º de outubro.' },
  { season: 'Inverno', months: 'dez – fev', recommendation: 'Frio no norte, ameno no sul. Ideal para Harbin e Hainan.' },
]

import type { ComponentType } from 'react'
import { Climate } from '@/features/climate'
import { Culture } from '@/features/culture'
import { Currency } from '@/features/currency'
import { Food } from '@/features/food'
import { Geography } from '@/features/geography'
import { History } from '@/features/history'
import { Music } from '@/features/music'

export interface SectionConfig {
  id: string
  label: string
  component: ComponentType<{ id: string }>
}

/**
 * Registro único das seções da página.
 * A ordem aqui define a ordem na navegação e na página.
 */
export const SECTIONS: readonly SectionConfig[] = [
  { id: 'historia', label: 'História', component: History },
  { id: 'cultura', label: 'Cultura', component: Culture },
  { id: 'geografia', label: 'Geografia', component: Geography },
  { id: 'comidas', label: 'Comidas', component: Food },
  { id: 'clima', label: 'Clima', component: Climate },
  { id: 'dinheiro', label: 'Dinheiro', component: Currency },
  { id: 'quiz', label: 'Quiz', component: Music },
]

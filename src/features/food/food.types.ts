import type { Photo } from '@/types/image'

export type Cuisine = 'Sichuan' | 'Cantonesa' | 'Pequim' | 'Jiangnan' | 'Noroeste' | 'Nacional'

export type DishId =
  | 'peking-duck'
  | 'har-gow'
  | 'mapo-tofu'
  | 'hot-pot'
  | 'xiaolongbao'
  | 'lamian'
  | 'jiaozi'
  | 'char-siu'

export interface Dish {
  id: DishId
  name: string
  originalName: string
  cuisine: Cuisine
  description: string
  image: Photo
}

export type Difficulty = 'Fácil' | 'Média' | 'Difícil'

export interface IngredientGroup {
  title?: string
  items: readonly string[]
}

export interface Recipe {
  yield: string
  totalTime: string
  difficulty: Difficulty
  ingredients: readonly IngredientGroup[]
  steps: readonly string[]
  tip?: string
}

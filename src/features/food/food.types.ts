export type Cuisine = 'Sichuan' | 'Cantonesa' | 'Pequim' | 'Jiangnan' | 'Noroeste' | 'Nacional'

export interface Dish {
  name: string
  originalName: string
  cuisine: Cuisine
  icon: string
  description: string
}

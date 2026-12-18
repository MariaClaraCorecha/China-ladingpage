import type { Photo } from '@/types/image'

export interface ClimateZone {
  region: string
  type: string
  example: string
  description: string
  image: Photo
}

export interface TravelSeason {
  season: string
  months: string
  recommendation: string
}

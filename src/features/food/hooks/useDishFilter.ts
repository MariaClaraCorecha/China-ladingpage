import { useMemo, useState } from 'react'
import type { Cuisine, Dish } from '../food.types'

export const ALL_CUISINES = 'Todas' as const

export type CuisineOption = Cuisine | typeof ALL_CUISINES

export function useDishFilter(dishes: readonly Dish[]) {
  const [selected, setSelected] = useState<CuisineOption>(ALL_CUISINES)

  const options = useMemo<CuisineOption[]>(
    () => [ALL_CUISINES, ...new Set(dishes.map((dish) => dish.cuisine))],
    [dishes],
  )

  const filtered = useMemo(
    () => (selected === ALL_CUISINES ? dishes : dishes.filter((dish) => dish.cuisine === selected)),
    [dishes, selected],
  )

  return { options, selected, setSelected, filtered }
}

import { useState } from 'react'
import { Button, Card, CardGrid, Section } from '@/components/ui'
import { CuisineFilter } from './components/CuisineFilter'
import { RecipeDialog } from './components/RecipeDialog'
import { DISHES } from './food.data'
import type { Dish } from './food.types'
import { useDishFilter } from './hooks/useDishFilter'
import { RECIPES } from './recipes.data'

interface FoodProps {
  id: string
}

export function Food({ id }: FoodProps) {
  const { options, selected, setSelected, filtered } = useDishFilter(DISHES)
  const [openDish, setOpenDish] = useState<Dish | null>(null)

  return (
    <Section
      id={id}
      variant="muted"
      eyebrow="Comidas"
      title="Muito além do yakissoba"
      description="A culinária chinesa é tradicionalmente dividida em oito grandes escolas regionais. Conheça alguns pratos emblemáticos e aprenda a prepará-los em casa."
    >
      <CuisineFilter options={options} selected={selected} onChange={setSelected} />

      <CardGrid>
        {filtered.map((dish) => (
          <li key={dish.id}>
            <Card
              title={dish.name}
              image={dish.image}
              subtitle={`${dish.originalName} — ${dish.cuisine}`}
              actions={
                <Button variant="ghost" onClick={() => setOpenDish(dish)}>
                  Ver receita
                </Button>
              }
            >
              <p>{dish.description}</p>
            </Card>
          </li>
        ))}
      </CardGrid>

      <RecipeDialog
        dish={openDish}
        recipe={openDish ? RECIPES[openDish.id] : null}
        onClose={() => setOpenDish(null)}
      />
    </Section>
  )
}

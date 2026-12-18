import { Card, CardGrid, Section } from '@/components/ui'
import { CuisineFilter } from './components/CuisineFilter'
import { DISHES } from './food.data'
import { useDishFilter } from './hooks/useDishFilter'

interface FoodProps {
  id: string
}

export function Food({ id }: FoodProps) {
  const { options, selected, setSelected, filtered } = useDishFilter(DISHES)

  return (
    <Section
      id={id}
      variant="muted"
      eyebrow="Comidas"
      title="Muito além do yakissoba"
      description="A culinária chinesa é tradicionalmente dividida em oito grandes escolas regionais. Conheça alguns pratos emblemáticos."
    >
      <CuisineFilter options={options} selected={selected} onChange={setSelected} />

      <CardGrid>
        {filtered.map(({ name, originalName, cuisine, icon, description }) => (
          <li key={name}>
            <Card title={name} icon={icon} subtitle={`${originalName} — ${cuisine}`}>
              <p>{description}</p>
            </Card>
          </li>
        ))}
      </CardGrid>
    </Section>
  )
}

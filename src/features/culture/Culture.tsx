import { Card, CardGrid, Section } from '@/components/ui'
import { CULTURAL_ASPECTS } from './culture.data'

interface CultureProps {
  id: string
}

export function Culture({ id }: CultureProps) {
  return (
    <Section
      id={id}
      variant="muted"
      eyebrow="Cultura"
      title="Tradições que atravessam milênios"
      description="Festivais, artes e filosofias que continuam vivos no dia a dia dos chineses."
    >
      <CardGrid>
        {CULTURAL_ASPECTS.map(({ title, description, image }) => (
          <li key={title}>
            <Card title={title} image={image}>
              <p>{description}</p>
            </Card>
          </li>
        ))}
      </CardGrid>
    </Section>
  )
}

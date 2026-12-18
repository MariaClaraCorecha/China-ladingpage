import { Card, CardGrid, Section, StatGrid } from '@/components/ui'
import { GEOGRAPHIC_REGIONS, GEOGRAPHY_NOTE, GEOGRAPHY_STATS } from './geography.data'
import styles from './Geography.module.css'

interface GeographyProps {
  id: string
}

export function Geography({ id }: GeographyProps) {
  return (
    <Section
      id={id}
      eyebrow="Geografia"
      title="Um território de contrastes"
      description="O terceiro ou quarto maior país do mundo em área, com montanhas, desertos, planícies férteis e um extenso litoral."
    >
      <StatGrid stats={GEOGRAPHY_STATS} />

      <CardGrid minItemWidth={300}>
        {GEOGRAPHIC_REGIONS.map(({ name, description, image }) => (
          <li key={name}>
            <Card title={name} image={image}>
              <p>{description}</p>
            </Card>
          </li>
        ))}
      </CardGrid>

      <p className={styles.note}>{GEOGRAPHY_NOTE}</p>
    </Section>
  )
}

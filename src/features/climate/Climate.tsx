import { Card, CardGrid, Section } from '@/components/ui'
import { CLIMATE_ZONES, TRAVEL_SEASONS } from './climate.data'
import { SeasonTable } from './components/SeasonTable'

interface ClimateProps {
  id: string
}

export function Climate({ id }: ClimateProps) {
  return (
    <Section
      id={id}
      eyebrow="Clima"
      title="Do frio siberiano ao calor tropical"
      description="Com dimensões continentais, a China reúne climas muito diferentes, fortemente influenciados pelas monções."
    >
      <CardGrid>
        {CLIMATE_ZONES.map(({ region, type, example, description, image }) => (
          <li key={region}>
            <Card title={region} image={image} subtitle={`${type} · ex.: ${example}`}>
              <p>{description}</p>
            </Card>
          </li>
        ))}
      </CardGrid>

      <SeasonTable seasons={TRAVEL_SEASONS} />
    </Section>
  )
}

import { Section } from '@/components/ui'
import { Timeline } from './components/Timeline'
import { HISTORICAL_PERIODS } from './history.data'

interface HistoryProps {
  id: string
}

export function History({ id }: HistoryProps) {
  return (
    <Section
      id={id}
      eyebrow="História"
      title="Uma das civilizações contínuas mais antigas do mundo"
      description="Do surgimento da escrita à potência econômica atual, a história chinesa é marcada pela sucessão de dinastias."
    >
      <Timeline periods={HISTORICAL_PERIODS} />
    </Section>
  )
}

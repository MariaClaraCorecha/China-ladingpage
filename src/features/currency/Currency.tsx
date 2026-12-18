import { Card, CardGrid, Section, StatGrid } from '@/components/ui'
import { Banknotes } from './components/Banknotes'
import { BANKNOTES, CURRENCY_FACTS, CURRENCY_STATS } from './currency.data'

interface CurrencyProps {
  id: string
}

export function Currency({ id }: CurrencyProps) {
  return (
    <Section
      id={id}
      variant="muted"
      eyebrow="Dinheiro"
      title="Renminbi, a moeda do povo"
      description="Entenda como funciona o dinheiro chinês e por que quase ninguém mais usa dinheiro vivo no país."
    >
      <StatGrid stats={CURRENCY_STATS} />

      <CardGrid>
        {CURRENCY_FACTS.map(({ title, icon, description }) => (
          <li key={title}>
            <Card title={title} icon={icon}>
              <p>{description}</p>
            </Card>
          </li>
        ))}
      </CardGrid>

      <Banknotes values={BANKNOTES} />
    </Section>
  )
}

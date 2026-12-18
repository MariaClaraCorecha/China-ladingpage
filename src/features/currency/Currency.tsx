import { IMAGES } from '@/assets/images'
import { Card, CardGrid, Figure, Section, StatGrid } from '@/components/ui'
import { Banknotes } from './components/Banknotes'
import { BANKNOTES, CURRENCY_FACTS, CURRENCY_STATS } from './currency.data'
import styles from './Currency.module.css'

interface CurrencyProps {
  id: string
}

const MOBILE_PAYMENT_PHOTO = {
  ...IMAGES.currency.mobilePay,
  alt: 'Placa com QR codes do WeChat Pay e do Alipay no balcão de uma cafeteria',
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

      <div className={styles.layout}>
        <CardGrid minItemWidth={240}>
          {CURRENCY_FACTS.map(({ title, icon, description }) => (
            <li key={title}>
              <Card title={title} icon={icon}>
                <p>{description}</p>
              </Card>
            </li>
          ))}
        </CardGrid>

        <Figure
          image={MOBILE_PAYMENT_PHOTO}
          caption="No comércio chinês, é comum pagar escaneando o QR code do WeChat Pay ou do Alipay."
        />
      </div>

      <Banknotes values={BANKNOTES} />
    </Section>
  )
}

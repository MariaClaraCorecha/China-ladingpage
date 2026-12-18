import type { HistoricalPeriod } from '../history.types'
import styles from './Timeline.module.css'

interface TimelineProps {
  periods: readonly HistoricalPeriod[]
}

export function Timeline({ periods }: TimelineProps) {
  return (
    <ol className={styles.timeline}>
      {periods.map(({ name, period, highlight, image }) => (
        <li key={name} className={styles.item}>
          <img className={styles.image} src={image.src} alt={image.alt} loading="lazy" decoding="async" />
          <div>
            <span className={styles.period}>{period}</span>
            <h3 className={styles.name}>{name}</h3>
            <p className={styles.highlight}>{highlight}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

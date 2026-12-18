import type { HistoricalPeriod } from '../history.types'
import styles from './Timeline.module.css'

interface TimelineProps {
  periods: readonly HistoricalPeriod[]
}

export function Timeline({ periods }: TimelineProps) {
  return (
    <ol className={styles.timeline}>
      {periods.map(({ name, period, highlight }) => (
        <li key={name} className={styles.item}>
          <span className={styles.period}>{period}</span>
          <h3 className={styles.name}>{name}</h3>
          <p className={styles.highlight}>{highlight}</p>
        </li>
      ))}
    </ol>
  )
}

import styles from './StatGrid.module.css'

export interface Stat {
  label: string
  value: string
}

interface StatGridProps {
  stats: readonly Stat[]
}

export function StatGrid({ stats }: StatGridProps) {
  return (
    <dl className={styles.grid}>
      {stats.map(({ label, value }) => (
        <div key={label} className={styles.item}>
          <dt className={styles.label}>{label}</dt>
          <dd className={styles.value}>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

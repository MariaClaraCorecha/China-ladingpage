import styles from './Banknotes.module.css'

interface BanknotesProps {
  values: readonly number[]
}

export function Banknotes({ values }: BanknotesProps) {
  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>Cédulas em circulação</h3>
      <ul className={styles.list}>
        {values.map((value) => (
          <li key={value} className={styles.note}>
            <span className={styles.value}>¥{value}</span>
            <span className={styles.label}>yuan</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

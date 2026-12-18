import type { TravelSeason } from '../climate.types'
import styles from './SeasonTable.module.css'

interface SeasonTableProps {
  seasons: readonly TravelSeason[]
}

export function SeasonTable({ seasons }: SeasonTableProps) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <caption className={styles.caption}>Quando viajar</caption>
        <thead>
          <tr>
            <th scope="col">Estação</th>
            <th scope="col">Meses</th>
            <th scope="col">O que esperar</th>
          </tr>
        </thead>
        <tbody>
          {seasons.map(({ season, months, recommendation }) => (
            <tr key={season}>
              <th scope="row">{season}</th>
              <td>{months}</td>
              <td>{recommendation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

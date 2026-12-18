import styles from './CuisineFilter.module.css'

interface CuisineFilterProps<T extends string> {
  options: readonly T[]
  selected: T
  onChange: (value: T) => void
}

export function CuisineFilter<T extends string>({ options, selected, onChange }: CuisineFilterProps<T>) {
  return (
    <div role="group" aria-label="Filtrar por culinária" className={styles.filter}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === selected}
          className={styles.button}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

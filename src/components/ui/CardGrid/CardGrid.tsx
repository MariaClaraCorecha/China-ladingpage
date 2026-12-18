import type { CSSProperties, ReactNode } from 'react'
import styles from './CardGrid.module.css'

interface CardGridProps {
  minItemWidth?: number
  children: ReactNode
}

export function CardGrid({ minItemWidth = 260, children }: CardGridProps) {
  const style = { '--min-item-width': `${minItemWidth}px` } as CSSProperties

  return (
    <ul className={styles.grid} style={style}>
      {children}
    </ul>
  )
}

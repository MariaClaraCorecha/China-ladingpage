import type { ReactNode } from 'react'
import styles from './Card.module.css'

interface CardProps {
  title: string
  icon?: string
  subtitle?: string
  children: ReactNode
}

export function Card({ title, icon, subtitle, children }: CardProps) {
  return (
    <article className={styles.card}>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <h3 className={styles.title}>{title}</h3>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      <div className={styles.body}>{children}</div>
    </article>
  )
}

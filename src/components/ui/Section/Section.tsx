import type { ReactNode } from 'react'
import styles from './Section.module.css'

type SectionVariant = 'light' | 'muted' | 'dark'

interface SectionProps {
  id: string
  eyebrow: string
  title: string
  description?: string
  variant?: SectionVariant
  children: ReactNode
}

export function Section({ id, eyebrow, title, description, variant = 'light', children }: SectionProps) {
  const headingId = `${id}-title`

  return (
    <section id={id} aria-labelledby={headingId} className={`${styles.section} ${styles[variant]}`}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>{eyebrow}</span>
          <h2 id={headingId} className={styles.title}>
            {title}
          </h2>
          {description && <p className={styles.description}>{description}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}

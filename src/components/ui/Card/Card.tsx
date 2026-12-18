import type { ReactNode } from 'react'
import type { Photo } from '@/types/image'
import styles from './Card.module.css'

interface CardProps {
  title: string
  icon?: string
  subtitle?: string
  image?: Photo
  actions?: ReactNode
  children: ReactNode
}

export function Card({ title, icon, subtitle, image, actions, children }: CardProps) {
  return (
    <article className={styles.card}>
      {image && <img className={styles.image} src={image.src} alt={image.alt} loading="lazy" decoding="async" />}

      <div className={styles.content}>
        {icon && (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        )}
        <h3 className={styles.title}>{title}</h3>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        <div className={styles.body}>{children}</div>
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </article>
  )
}

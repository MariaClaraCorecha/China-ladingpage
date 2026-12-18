import type { ReactNode } from 'react'
import styles from './Footer.module.css'

const CURRENT_YEAR = new Date().getFullYear()

interface FooterProps {
  children?: ReactNode
}

export function Footer({ children }: FooterProps) {
  return (
    <footer className={styles.footer}>
      {children}
      <p>
        <span aria-hidden="true">中国</span> · Landing page educativa sobre a China · {CURRENT_YEAR}
      </p>
    </footer>
  )
}

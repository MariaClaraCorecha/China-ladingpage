import { useState } from 'react'
import styles from './Header.module.css'

interface NavItem {
  id: string
  label: string
}

interface HeaderProps {
  items: readonly NavItem[]
}

export function Header({ items }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#inicio" className={styles.brand} onClick={closeMenu}>
          <span className={styles.logo} aria-hidden="true">
            中
          </span>
          China
        </a>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={isMenuOpen}
          aria-controls="main-nav"
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="main-nav" aria-label="Seções" className={`${styles.nav} ${isMenuOpen ? styles.open : ''}`}>
          <ul className={styles.list}>
            {items.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className={styles.link} onClick={closeMenu}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

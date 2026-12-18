import styles from './Footer.module.css'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        <span aria-hidden="true">中国</span> · Landing page educativa sobre a China · {CURRENT_YEAR}
      </p>
    </footer>
  )
}

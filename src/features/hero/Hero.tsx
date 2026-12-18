import type { CSSProperties } from 'react'
import { IMAGES } from '@/assets/images'
import styles from './Hero.module.css'

interface HeroProps {
  id: string
  ctaTarget: string
}

const backgroundStyle = { '--hero-image': `url(${IMAGES.hero.greatWall.src})` } as CSSProperties

export function Hero({ id, ctaTarget }: HeroProps) {
  return (
    <section id={id} className={styles.hero} style={backgroundStyle}>
      <div className={styles.content}>
        <span className={styles.chars} aria-hidden="true">
          中国
        </span>
        <h1 className={styles.title}>Descubra a China</h1>
        <p className={styles.subtitle}>
          Mais de 3.000 anos de história escrita, 1,4 bilhão de pessoas e um território que vai dos picos do Himalaia
          às praias tropicais de Hainan.
        </p>
        <a href={`#${ctaTarget}`} className={styles.cta}>
          Começar a explorar
        </a>
      </div>
    </section>
  )
}

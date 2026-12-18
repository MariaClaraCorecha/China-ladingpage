import type { Photo } from '@/types/image'
import styles from './Figure.module.css'

interface FigureProps {
  image: Photo
  caption: string
}

export function Figure({ image, caption }: FigureProps) {
  return (
    <figure className={styles.figure}>
      <img className={styles.image} src={image.src} alt={image.alt} loading="lazy" decoding="async" />
      <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
  )
}

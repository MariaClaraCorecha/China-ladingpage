import { IMAGES } from '@/assets/images'
import type { ImageAsset } from '@/types/image'
import styles from './ImageCredits.module.css'

const ALL_IMAGES: readonly ImageAsset[] = Object.values(IMAGES).flatMap((group) => Object.values(group))

export function ImageCredits() {
  return (
    <details className={styles.details}>
      <summary className={styles.summary}>Créditos das fotos ({ALL_IMAGES.length})</summary>
      <p className={styles.intro}>
        Todas as fotos vêm do Wikimedia Commons e são usadas sob licenças livres. Clique no título para ver o original.
      </p>
      <ul className={styles.list}>
        {ALL_IMAGES.map(({ src, credit }) => (
          <li key={src}>
            <a href={credit.sourceUrl} target="_blank" rel="noreferrer">
              {credit.title}
            </a>{' '}
            — {credit.author},{' '}
            {credit.licenseUrl ? (
              <a href={credit.licenseUrl} target="_blank" rel="noreferrer">
                {credit.license}
              </a>
            ) : (
              credit.license
            )}
          </li>
        ))}
      </ul>
    </details>
  )
}

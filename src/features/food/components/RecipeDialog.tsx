import { useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import type { Dish, Recipe } from '../food.types'
import styles from './RecipeDialog.module.css'

interface RecipeDialogProps {
  dish: Dish | null
  recipe: Recipe | null
  onClose: () => void
}

export function RecipeDialog({ dish, recipe, onClose }: RecipeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const isOpen = dish !== null && recipe !== null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="recipe-title"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      {dish && recipe && (
        <div className={styles.panel}>
          <button type="button" className={styles.close} aria-label="Fechar receita" onClick={onClose}>
            ×
          </button>

          <img className={styles.image} src={dish.image.src} alt={dish.image.alt} />

          <div className={styles.content}>
            <header className={styles.header}>
              <span className={styles.eyebrow}>Receita · {dish.cuisine}</span>
              <h2 id="recipe-title" className={styles.title}>
                {dish.name}
              </h2>
              <p className={styles.original}>{dish.originalName}</p>

              <dl className={styles.meta}>
                <div>
                  <dt>Rendimento</dt>
                  <dd>{recipe.yield}</dd>
                </div>
                <div>
                  <dt>Tempo</dt>
                  <dd>{recipe.totalTime}</dd>
                </div>
                <div>
                  <dt>Dificuldade</dt>
                  <dd>{recipe.difficulty}</dd>
                </div>
              </dl>
            </header>

            <div className={styles.columns}>
              <section aria-labelledby="recipe-ingredients">
                <h3 id="recipe-ingredients" className={styles.heading}>
                  Ingredientes
                </h3>
                {recipe.ingredients.map((group, index) => (
                  <div key={group.title ?? index} className={styles.group}>
                    {group.title && <h4 className={styles.groupTitle}>{group.title}</h4>}
                    <ul className={styles.ingredients}>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              <section aria-labelledby="recipe-steps">
                <h3 id="recipe-steps" className={styles.heading}>
                  Modo de preparo
                </h3>
                <ol className={styles.steps}>
                  {recipe.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </section>
            </div>

            {recipe.tip && (
              <p className={styles.tip}>
                <strong>Dica:</strong> {recipe.tip}
              </p>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}

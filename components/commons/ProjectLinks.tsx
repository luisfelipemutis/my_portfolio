'use client'

import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { useTranslations } from 'next-intl'
import clsx from 'clsx'

interface ProjectLinksProps {
  /** Links del proyecto; cada botón se renderiza solo si su URL existe. */
  links: { gitHub?: string; web?: string }
  /**
   * `compact` (default): botones icon-only cuadrados, para el footer de las
   * cards. `full`: ícono + label, para el hero de la página de detalle.
   */
  variant?: 'compact' | 'full'
  /** Título del proyecto, para desambiguar el aria-label entre varias cards. */
  title?: string
  /** Clases del contenedor (posicionamiento/stacking según el consumidor). */
  className?: string
}

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

/**
 * Botones de enlace externo (GitHub / sitio en producción) de un proyecto.
 * Renderiza cada botón solo si su URL está presente y no vacía; si no hay
 * ninguna, devuelve `null`. Pensado para vivir por encima de un "stretched
 * link" (la card entera es un ancla al case study): en `compact` los botones
 * llevan `relative z-2` para quedar por encima del overlay y seguir siendo
 * clickeables sin anidar anclas.
 */
export default function ProjectLinks({
  links,
  variant = 'compact',
  title,
  className,
}: ProjectLinksProps) {
  const t = useTranslations('projects.buttons')

  const hasGit = Boolean(links.gitHub)
  const hasWeb = Boolean(links.web)
  if (!hasGit && !hasWeb) return null

  const label = (base: string) => (title ? `${base} — ${title}` : base)

  // Sin color de texto en el base: cada variante fija el suyo, así no compiten
  // `text-*` (el ganador dependería del orden de emisión del CSS, no de clsx).
  const baseButton =
    'inline-flex min-h-11 items-center rounded-lg border border-[var(--portfolio-border)] transition-[border-color,background,transform,color] duration-300 ease-signature hover:-translate-y-0.5 hover:border-[var(--portfolio-accent)] hover:bg-[var(--portfolio-surface-alt)] hover:text-[var(--portfolio-accent)]'

  const compact =
    'relative z-2 h-11 w-11 justify-center bg-[var(--portfolio-card)]/90 text-[var(--portfolio-text-strong)] backdrop-blur-sm'
  const full =
    'justify-center gap-2.5 px-5 text-[12px] font-bold text-[var(--portfolio-text-strong)]'

  const buttonClass = clsx(
    baseButton,
    variant === 'compact' ? compact : full,
    FOCUS_RING,
  )

  return (
    <div className={clsx('flex items-center gap-2.5', className)}>
      {hasGit && (
        <a
          href={links.gitHub}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label(t('gitButton'))}
          title={label(t('gitButton'))}
          className={buttonClass}
        >
          <FiGithub aria-hidden="true" />
          {variant === 'full' && <span>{t('gitButton')}</span>}
        </a>
      )}

      {hasWeb && (
        <a
          href={links.web}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label(t('webButton'))}
          title={label(t('webButton'))}
          className={buttonClass}
        >
          <FiExternalLink aria-hidden="true" />
          {variant === 'full' && <span>{t('webButton')}</span>}
        </a>
      )}
    </div>
  )
}

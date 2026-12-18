'use client'

import { type MouseEvent } from 'react'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import clsx from 'clsx'
import { projects, getProjectBySlug } from '@/data/projects/projects'
import { usePageNavigate } from '@/hooks'
import ProjectLinks from '@/components/commons/ProjectLinks'

/** Bloque técnico de "Lo que construí" (resuelto vía `t.raw`, ver projects.ts). */
interface BuiltBlock {
  title: string
  description: string
}

interface ProjectCaseStudyProps {
  /** Slug validado en la page server (que ya resolvió el `notFound`). */
  slug: string
}

const CONTENT_PADDING = 'px-[clamp(20px,5vw,48px)]'
const SECTION_LABEL =
  'font-mono text-[12px] uppercase tracking-[0.14em] text-accent'
const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

/**
 * Case study individual de un proyecto (RFC-16). Es client component porque usa
 * `usePageNavigate` (cortina wipe) y `useTranslations`. Recibe el `slug`
 * validado y resuelve los datos del proyecto. La navegación de vuelta/al inicio
 * la resuelve el navbar global, que funciona desde cualquier página.
 */
export default function ProjectCaseStudy({ slug }: ProjectCaseStudyProps) {
  const t = useTranslations('projects')
  const locale = useLocale()
  const navigate = usePageNavigate()

  const project = getProjectBySlug(slug)
  // La page ya llamó `notFound()`; este guard es defensivo (y estrecha el tipo).
  if (!project) return null

  const index = projects.findIndex((p) => p.slug === slug)
  const total = String(projects.length).padStart(2, '0')
  const currentNumber = String(index + 1).padStart(2, '0')
  const nextProject = projects[(index + 1) % projects.length]

  const title = t(project.title)
  const category = t(project.category)
  const lede = t(project.lede)
  const role = t(project.role)
  const client = t(project.client)
  const challengeHeadline = t(project.caseStudy.challenge.headline)
  const challengeBody = t(project.caseStudy.challenge.body)
  const built = t.raw(project.caseStudy.built) as BuiltBlock[]
  const builtBlocks = Array.isArray(built) ? built : []
  const results = project.caseStudy.results
  const stack = project.stack.join(' · ')

  const nextTitle = t(nextProject.title)

  const nextHref = `/${locale}/proyectos/${nextProject.slug}`

  // `navigate` (next-intl) antepone el locale actual, por eso recibe rutas sin
  // prefijo. El `href` del ancla queda con prefijo para el fallback (nueva pestaña).
  const goNext = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    navigate(`/proyectos/${nextProject.slug}`)
  }

  return (
    <main id="main-content" className="relative overflow-x-clip">
      <div className="mx-auto max-w-300">
        {/* -------------------------- Topbar -------------------------- */}
        <div
          className={clsx(
            'flex items-center py-[clamp(16px,2vw,24px)]',
            CONTENT_PADDING,
          )}
        >
          <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-faint">
            {t('detail.projectLabel')} {currentNumber}{' '}
            <span className="text-accent">/</span> {total}
          </span>
        </div>

        <article aria-label={t('detail.ariaArticle', { title })}>
          {/* --------------------------- Hero --------------------------- */}
          <header
            className={clsx(
              'pt-[clamp(20px,3vw,36px)] pb-[clamp(24px,3vw,44px)]',
              CONTENT_PADDING,
            )}
          >
            <p className="mb-[clamp(16px,2vw,24px)] font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              ( {category} )
            </p>

            <h1 className="max-w-[1100px] font-sans font-bold uppercase leading-[0.9] tracking-[-0.055em] text-[var(--portfolio-text-bright)] text-[clamp(42px,7.5vw,108px)]">
              {title}
            </h1>

            <p className="mt-[clamp(16px,2vw,24px)] max-w-[62ch] text-[clamp(14px,1.2vw,16px)] leading-[1.7] text-[var(--portfolio-text)]">
              {lede}
            </p>

            {/* Grid meta: 2 col mobile, 4 col ≥820px */}
            <dl className="mt-[clamp(20px,3vw,32px)] grid grid-cols-2 gap-x-[clamp(16px,3vw,32px)] gap-y-4 border-t-[1.5px] border-border pt-5 min-[820px]:grid-cols-4">
              <MetaItem label={t('detail.metaRole')} value={role} />
              <MetaItem label={t('detail.metaYear')} value={String(project.year)} />
              <MetaItem label={t('detail.metaClient')} value={client} />
              <MetaItem label={t('detail.metaStack')} value={stack} />
            </dl>

            {/* Enlaces externos (GitHub / sitio en producción), condicionales. */}
            <ProjectLinks
              links={project.links}
              variant="full"
              className="mt-[clamp(20px,2vw,28px)] flex-wrap"
            />
          </header>

          {/* --------------------- Imagen hero full-bleed --------------------- */}
          <div className={CONTENT_PADDING}>
            <div className="relative h-[clamp(280px,52vw,640px)] w-full overflow-hidden rounded-xl border border-[var(--portfolio-border)] bg-bg-card shadow-[0_24px_70px_rgb(0_0_0_/_12%)]">
              <Image
                src={project.image}
                alt={title}
                fill
                sizes="(min-width: 1200px) 1200px, 100vw"
                priority
                className="object-cover"
              />
              {/* Cuadrado decorativo de acento, esquina inferior izquierda */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-13.5 w-13.5 bg-accent"
              />
              <span
                aria-hidden="true"
                className="absolute right-4 top-4 font-mono text-[11px] uppercase tracking-[0.12em] text-text mix-blend-difference"
              >
                {t('detail.figOverview')}
              </span>
            </div>
          </div>

          {/* ----------------------- [ 01 ] EL DESAFÍO ----------------------- */}
          <section
            aria-label={t('detail.ariaChallenge')}
            className={clsx(
              'py-[clamp(40px,5vw,72px)]',
              CONTENT_PADDING,
            )}
          >
            <p aria-hidden="true" className={clsx('mb-[clamp(24px,4vw,40px)]', SECTION_LABEL)}>
              [ 01 ]{'  '}{t('detail.challengeLabel')}
            </p>
            <div className="grid gap-[clamp(20px,3vw,40px)] min-[820px]:grid-cols-[1fr_1fr]">
              <h2 className="font-sans font-medium leading-[1.15] tracking-[-0.02em] text-text text-[clamp(20px,2.4vw,30px)]">
                {challengeHeadline}
              </h2>
              <p className="font-mono text-[13.5px] leading-[1.8] text-muted">
                {challengeBody}
              </p>
            </div>
          </section>

          {/* -------------------- [ 02 ] LO QUE CONSTRUÍ -------------------- */}
          <section
            aria-label={t('detail.ariaBuilt')}
            className={clsx('bg-bg-warm py-[clamp(40px,5vw,72px)]', CONTENT_PADDING)}
          >
            <div className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-baseline justify-between gap-4">
              <p aria-hidden="true" className={SECTION_LABEL}>
                [ 02 ]{'  '}{t('detail.builtLabel')}
              </p>
              <h2 className="font-sans font-semibold uppercase tracking-[-0.01em] text-text text-[clamp(20px,2.4vw,32px)]">
                {t('detail.architecture')}
              </h2>
            </div>

            <ol className="grid grid-cols-1 gap-x-[clamp(24px,4vw,56px)] gap-y-[clamp(24px,4vw,44px)] min-[820px]:grid-cols-2">
              {builtBlocks.map((block, i) => (
                <li
                  key={`${block.title}-${i}`}
                  className="flex gap-4 border-t-[1.5px] border-border pt-5"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-[13px] text-accent"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-sans text-[clamp(16px,1.6vw,20px)] font-semibold leading-tight text-text">
                      {block.title}
                    </h3>
                    <p className="mt-2 font-mono text-[13px] leading-[1.75] text-muted">
                      {block.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* ---------------------- Resultados (condicional) ---------------------- */}
          {results && results.length > 0 && (
            <section
              aria-label={t('detail.ariaResults')}
              className={clsx('py-[clamp(40px,5vw,72px)]', CONTENT_PADDING)}
            >
              <p aria-hidden="true" className={clsx('mb-[clamp(24px,4vw,40px)]', SECTION_LABEL)}>
                {t('detail.resultsLabel')}
              </p>
              <dl className="grid grid-cols-2 gap-[clamp(20px,3vw,40px)] min-[820px]:grid-cols-4">
                {results.map((result) => (
                  <div
                    key={result.label}
                    className="border-t-[1.5px] border-border pt-5"
                  >
                    <dd className="font-sans text-[clamp(32px,4vw,56px)] font-semibold leading-none tracking-[-0.03em] text-accent">
                      {result.value}
                    </dd>
                    <dt className="mt-3 font-mono text-[12px] uppercase tracking-widest text-muted">
                      {result.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* ------------------------- [ 03 ] GALERÍA ------------------------- */}
          <section
            aria-label={t('detail.ariaGallery')}
            className={clsx('py-[clamp(40px,5vw,72px)]', CONTENT_PADDING)}
          >
            {project.gallery && project.gallery.length > 0 &&
              <p aria-hidden="true" className={clsx('mb-[clamp(24px,4vw,40px)]', SECTION_LABEL)}>
                [ 03 ]{'  '}{t('detail.galleryLabel')}
              </p>
            }

            <div className="grid grid-cols-1 gap-4 min-[820px]:grid-cols-2">

              {project.gallery ? project.gallery.map((src, i) => (
                <div
                  key={src}
                  className={clsx(
                    'gcard group relative aspect-video overflow-hidden border-[1.5px] border-border transition-transform duration-300 ease-signature hover:-translate-y-1.5',
                    i === 0 && 'min-[820px]:col-span-2',
                  )}
                >
                  <Image src={src} alt="" fill className="object-cover" />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-9.5 w-9.5 bg-accent transition-all duration-300 ease-signature group-hover:h-13.5 group-hover:w-13.5"
                  />
                </div>
              )) :
                <div className="col-span-full flex min-h-[clamp(160px,24vw,280px)] items-center justify-center border-[1.5px] border-dashed border-border">
                  <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-faint">
                    {t('detail.comingSoon')}
                  </span>
                </div>
              }

            </div>
          </section>

          {/* --------------------- Siguiente proyecto --------------------- */}
          <nav
            aria-label={t('detail.ariaNext')}
            className="border-t-[1.5px] border-border"
          >
            <a
              href={nextHref}
              onClick={goNext}
              aria-label={t('detail.ariaViewNext', { title: nextTitle })}
              className={clsx(
                'group relative flex flex-col gap-3 overflow-hidden bg-[var(--portfolio-surface)] py-[clamp(36px,5vw,64px)] transition-[background-color,transform] duration-300 ease-signature hover:bg-[var(--portfolio-surface-alt)]',
                CONTENT_PADDING,
                FOCUS_RING,
              )}
            >
              <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
                {t('detail.nextProject')}
              </span>
              <span className="flex items-center justify-between gap-4 font-sans font-bold uppercase leading-[0.92] tracking-[-0.045em] text-[var(--portfolio-text-bright)] text-[clamp(30px,5vw,64px)]">
                {nextTitle}
                <span
                  aria-hidden="true"
                  className="grid size-[clamp(48px,6vw,64px)] shrink-0 place-items-center rounded-lg border border-[var(--portfolio-border)] bg-[var(--portfolio-card)] text-[0.55em] text-accent transition-[border-color,background,transform] duration-300 ease-signature group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-accent group-hover:bg-[var(--portfolio-accent-strong)] group-hover:text-white"
                >
                  ↗
                </span>
              </span>
            </a>
          </nav>
        </article>
      </div>
    </main>
  )
}

/** Celda del grid meta del hero (ROL / AÑO / CLIENTE / STACK). */
function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
        {label}
      </dt>
      <dd className="mt-2 font-sans text-[clamp(13px,1.1vw,15px)] font-semibold leading-[1.5] text-[var(--portfolio-text-bright)]">
        {value}
      </dd>
    </div>
  )
}

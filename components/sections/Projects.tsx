'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { FiArrowUpRight, FiExternalLink, FiGithub, FiX } from 'react-icons/fi'
import { projects, type Project } from '@/data/projects/projects'
import { Carousel, Card } from '@/components/ui/apple-cards-carousel'
import { useGlitch } from '@/hooks/useGlitch'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const GLITCH_FIRE_AT = 0.99
const GLITCH_REARM_AT = 0.6
const MASK_SHIFT_PCT = 115
const easeCubicOut = (p: number) => 1 - Math.pow(1 - p, 3)

const SECTION_KICKER =
  'm-0 font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--portfolio-accent)]'
const ACTION_LINK =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--portfolio-border)] px-5 text-[12px] font-semibold text-[var(--portfolio-text-strong)] no-underline transition-[border-color,background,transform] hover:-translate-y-0.5 hover:border-[var(--portfolio-accent)] hover:bg-[var(--portfolio-surface-alt)] hover:text-[var(--portfolio-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--portfolio-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--portfolio-card)]'

interface ProjectModalProps {
  project: Project
  locale: string
  reducedMotion: boolean
  onClose: () => void
}

function ProjectModal({ project, locale, reducedMotion, onClose }: ProjectModalProps) {
  const t = useTranslations('redesign')
  const tProjects = useTranslations('projects')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const title = tProjects(project.title)
  const titleId = `project-modal-title-${project.slug}`
  const descriptionId = `project-modal-description-${project.slug}`

  const closeModal = () => {
    if (reducedMotion) {
      dialogRef.current?.close()
      onClose()
      return
    }

    if (dialogRef.current) {
      dialogRef.current.animate(
        [
          { opacity: 1, transform: 'translateY(0) scale(1)' },
          { opacity: 0, transform: 'translateY(28px) scale(0.955)' },
        ],
        { duration: 220, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
      ).finished.finally(() => {
        dialogRef.current?.close()
        onClose()
      })
    } else {
      onClose()
    }
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousBodyOverflow = document.body.style.overflow
    const previousRootOverflow = document.documentElement.style.overflow

    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    dialog.showModal()
    closeButtonRef.current?.focus()

    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousRootOverflow
      previousFocus?.focus({ preventScroll: true })
    }
  }, [])

  return (
    <motion.dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault()
        closeModal()
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Tab') return
        const focusable = Array.from(
          event.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
        ).filter((element) => element.getClientRects().length > 0)
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (!first || !last) return

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeModal()
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overscroll-contain border-0 bg-transparent p-3 text-[var(--portfolio-text-strong)] backdrop:bg-black/75 backdrop:backdrop-blur-md sm:p-6"
    >
      <div
        className="flex min-h-full items-center justify-center"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeModal()
        }}
      >
        <motion.article
          initial={reducedMotion ? false : { opacity: 0, y: 36, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 28, scale: 0.955 }}
          transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[920px] overflow-hidden rounded-xl border border-[var(--portfolio-border)] bg-[var(--portfolio-card)] shadow-[0_28px_96px_rgb(0_0_0_/_42%)]"
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeModal}
            aria-label={tProjects('closeDetails')}
            className="absolute top-4 right-4 z-10 grid size-11 place-items-center rounded-lg border border-white/25 bg-black/75 text-white transition-[border-color,background,transform] hover:-translate-y-0.5 hover:border-[var(--portfolio-accent)] hover:bg-[var(--portfolio-accent-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <FiX aria-hidden="true" className="text-xl" />
          </button>

          <div className="relative aspect-[16/8.5] w-full overflow-hidden border-b border-[var(--portfolio-border)] bg-[var(--portfolio-image-background)] sm:aspect-[16/7.5]">
            <Image src={project.image} alt="" fill sizes="(max-width: 760px) 100vw, 760px" className="object-cover" />
          </div>

          <div className="p-5 sm:p-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--portfolio-accent)]">{tProjects(project.category)}</p>
            <h2 id={titleId} className="mt-2 text-[clamp(26px,3.5vw,42px)] font-bold leading-[1.05] tracking-[-0.05em] text-[var(--portfolio-text-bright)]">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--portfolio-text)]">{project.stack.join(' / ')}</p>
            <p id={descriptionId} className="mt-5 max-w-[70ch] text-[13px] leading-[1.75] text-[var(--portfolio-text)]">{tProjects(project.description)}</p>

            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[var(--portfolio-border)] pt-4 text-sm sm:grid-cols-3">
              <div><dt className="text-xs text-[var(--portfolio-faint)]">{tProjects('detail.metaRole')}</dt><dd className="mt-1 text-[var(--portfolio-text-strong)]">{tProjects(project.role)}</dd></div>
              <div><dt className="text-xs text-[var(--portfolio-faint)]">{tProjects('detail.metaYear')}</dt><dd className="mt-1 text-[var(--portfolio-text-strong)]">{project.year}</dd></div>
              <div><dt className="text-xs text-[var(--portfolio-faint)]">{tProjects('detail.metaClient')}</dt><dd className="mt-1 text-[var(--portfolio-text-strong)]">{tProjects(project.client)}</dd></div>
            </dl>

            <div className="mt-5 flex flex-wrap gap-3">
              <a href={`/${locale}/proyectos/${project.slug}`} className="inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-[var(--portfolio-accent-strong)] px-5 text-[12px] font-bold text-white no-underline transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--portfolio-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--portfolio-card)]">
                {t('viewCase')}<FiArrowUpRight aria-hidden="true" />
              </a>
              {project.links.gitHub && (
                <a href={project.links.gitHub} target="_blank" rel="noopener noreferrer" className={ACTION_LINK}>
                  <FiGithub aria-hidden="true" />{tProjects('buttons.gitButton')}
                </a>
              )}
              {project.links.web && (
                <a href={project.links.web} target="_blank" rel="noopener noreferrer" className={ACTION_LINK}>
                  <FiExternalLink aria-hidden="true" />{tProjects('buttons.webButton')}
                </a>
              )}
            </div>
          </div>
        </motion.article>
      </div>
    </motion.dialog>
  )
}

const FeaturedProjectsSection = () => {
  const locale = useLocale()
  const t = useTranslations('redesign')
  const tProjects = useTranslations('projects')
  const reducedMotion = useReducedMotion()
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  // Mismo reveal y glitch ligados al scroll que el título de formación.
  const { ref: titleGlitchRef, trigger: triggerTitleGlitch } = useGlitch()
  const { scrollYProgress: titleProgress } = useScroll({
    target: titleGlitchRef,
    offset: ['start 0.82', 'start 0.42'],
  })
  const titleEased = useTransform(titleProgress, easeCubicOut)
  const titleMaskY = useTransform(titleEased, (e) => `${(1 - e) * MASK_SHIFT_PCT}%`)
  const titleGlitchDone = useRef(false)

  useMotionValueEvent(titleProgress, 'change', (p) => {
    if (p >= GLITCH_FIRE_AT && !titleGlitchDone.current) {
      titleGlitchDone.current = true
      triggerTitleGlitch()
    } else if (p < GLITCH_REARM_AT) {
      titleGlitchDone.current = false
    }
  })

  return (
    <section className="flex min-h-[calc(100dvh-var(--header-h))] scroll-mt-(--header-h) flex-col px-[clamp(20px,4vw,48px)] pt-[clamp(24px,3vh,38px)] pb-[clamp(24px,4vh,48px)] max-[700px]:pt-5 max-[700px]:pb-5" id="projects">
      <div className="mx-auto flex w-full max-w-420 flex-1 flex-col">
        <div className="mb-[clamp(18px,3vh,28px)] flex flex-wrap items-end justify-between gap-4 border-b border-[var(--portfolio-border)] pb-4">
          <p className={SECTION_KICKER}>
            <span aria-hidden="true">[ 04 ]</span>
            {'  '}{tProjects('sectionTitle')}
          </p>
          <h2
            ref={titleGlitchRef as RefObject<HTMLHeadingElement | null>}
            className="m-0 ml-auto text-right font-sans text-[clamp(38px,5.2vw,68px)] font-bold uppercase leading-[0.92] tracking-[-0.045em] text-text"
          >
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span style={{ y: reducedMotion ? '0%' : titleMaskY }} className="block">
                {t('featured')}
              </motion.span>
            </span>
          </h2>
        </div>

        <div className="flex flex-1 items-center">
          <Carousel
            id="project-grid"
            label={tProjects('ariaList')}
            previousLabel={tProjects('previousProjects')}
            nextLabel={tProjects('nextProjects')}
            items={projects.map((project) => {
              const title = tProjects(project.title)
              return (
                <Card
                  key={project.slug}
                  src={project.image}
                  title={title}
                  category={tProjects(project.category)}
                  stack={project.stack.slice(0, 4).join(' / ')}
                  label={tProjects('viewProject', { title })}
                  layoutId={reducedMotion ? undefined : `project-card-${project.slug}`}
                  onClick={() => setActiveProject(project)}
                />
              )
            })}
          />
        </div>
      </div>

      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {activeProject && (
            <ProjectModal
              key={activeProject.slug}
              project={activeProject}
              locale={locale}
              reducedMotion={reducedMotion}
              onClose={() => setActiveProject(null)}
            />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  )
}

export default FeaturedProjectsSection

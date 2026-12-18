'use client'

import { useRef, type RefObject } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { BsCodeSlash } from 'react-icons/bs'
import { FiArrowUp, FiLink } from 'react-icons/fi'
import { contactInfo, socials } from '@/data/contact/contact'
import { socialIcons } from '@/lib/portfolio-icons'
import BackgroundCanvasImpl from '@/components/ui/BackgroundCanvasImpl'
import {
  useGlitch,
  useLocalClock,
  useReducedMotion,
  useSectionCounter,
} from '@/hooks'
// Label mono superior de cada columna del grid (decorativo, aria-hidden).
const COLUMN_LABEL =
  'mb-[14px] font-mono text-[11px] tracking-[0.12em] text-faint'

// Desplazamiento vertical de entrada de cada columna (translateY px → 0).
const COL_SHIFT_PX = 28

// Umbrales del glitch del título (mismo patrón que About): burst al completar
// el reveal (p ≥ 0.99), rearmado al retroceder (p < 0.6).
const GLITCH_FIRE_AT = 0.99
const GLITCH_REARM_AT = 0.6
// Desplazamiento de la máscara del reveal (translateY 115% → 0).
const MASK_SHIFT_PCT = 115

/** Easing cubic-out del template aplicado sobre el progreso lineal del scroll. */
const easeCubicOut = (p: number) => 1 - Math.pow(1 - p, 3)

const Contact = () => {
  const t = useTranslations('contact')
  const tRedesign = useTranslations('redesign')
  const locale = useLocale()
  const reduced = useReducedMotion()

  // Reloj live en accent (patrón del Hero, extraído a hook reutilizable).
  const time = useLocalClock(locale)

  // Contador [ 00 ] → [ 06 ] al entrar el label en viewport (índice de sección).
  const { ref: counterRef, text: counterText } = useSectionCounter(6)

  // Año dinámico para el copyright (texto fijo, no i18n).
  const year = new Date().getFullYear()

  // --- Título ligado al scroll (idéntico a About): el MISMO ref es target del
  // scroll y del glitch. El mask-reveal se scrubbea con el progreso (cubic-out)
  // y el burst de glitch dispara al completar el reveal (p ≥ 0.99), rearmándose
  // al retroceder (p < 0.6) — en vez del useInView one-shot anterior, que
  // disparaba una sola vez y sin sincronizar con el final del reveal.
  const { ref: titleGlitchRef, trigger: triggerTitleGlitch } = useGlitch()
  const { scrollYProgress: titleProgress } = useScroll({
    target: titleGlitchRef,
    offset: ['start 0.82', 'start 0.42'],
  })
  const titleEased = useTransform(titleProgress, easeCubicOut)
  const titleMaskY = useTransform(titleEased, (e) => `${(1 - e) * MASK_SHIFT_PCT}%`)

  const glitchDone = useRef(false)
  useMotionValueEvent(titleProgress, 'change', (p) => {
    if (p >= GLITCH_FIRE_AT && !glitchDone.current) {
      glitchDone.current = true
      triggerTitleGlitch() // no-op interno con prefers-reduced-motion
    } else if (p < GLITCH_REARM_AT) {
      glitchDone.current = false
    }
  })

  // --- Fade escalonado de las 3 columnas ligado al scroll del grid.
  // Offset `start center`: progreso 0 cuando el borde superior del grid toca el
  // fondo del viewport; 1 cuando llega al centro. A diferencia de `end end` (que
  // no completa en la última sección: el footer de abajo impide que el borde
  // inferior del grid alcance el fondo del viewport, así el progreso se queda
  // corto y las columnas nunca asientan en opacity 1), con `start center` el
  // progreso máximo alcanzable ronda ~0.74. Por eso los rangos de cada columna
  // completan temprano (≤ 0.55) para revelarse por completo con margen.
  const gridRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: gridProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'start center'],
  })
  const col1Opacity = useTransform(gridProgress, [0, 0.35], [0, 1])
  const col1Y = useTransform(gridProgress, [0, 0.35], [COL_SHIFT_PX, 0])
  const col2Opacity = useTransform(gridProgress, [0.12, 0.45], [0, 1])
  const col2Y = useTransform(gridProgress, [0.12, 0.45], [COL_SHIFT_PX, 0])
  const col3Opacity = useTransform(gridProgress, [0.24, 0.55], [0, 1])
  const col3Y = useTransform(gridProgress, [0.24, 0.55], [COL_SHIFT_PX, 0])

  return (
    <section
      id="contact"
      aria-label={t('ariaSection')}
      className="relative isolate w-full scroll-mt-(--header-h) overflow-x-clip border-t border-[var(--portfolio-border)] bg-[var(--portfolio-page)] px-[clamp(20px,4vw,48px)] pt-[clamp(56px,9vw,130px)] pb-0"
    >
      <BackgroundCanvasImpl scope="section" />
      <div className="relative z-10 mx-auto max-w-420">
        {/* Label decorativa [ 06 ]  CONTACTO (corchetes, bloque propio). */}
        <div
          aria-hidden="true"
          className="mb-[clamp(36px,5vw,60px)] font-mono text-[12px] tracking-[0.14em] text-accent"
        >
          <motion.span ref={counterRef}>{counterText}</motion.span>
          {/* Doble espacio del template (colapsado en HTML normal). */}
          {'  '}
          <span>{t('sectionLabel')}</span>
        </div>

        {/* Título gigante HABLE + MOS con mask-reveal ligado al scroll + glitch. */}
        <h2
          ref={titleGlitchRef as RefObject<HTMLHeadingElement | null>}
          className="m-0 mb-[clamp(40px,6vw,72px)] font-sans text-[clamp(56px,13vw,180px)] font-bold uppercase leading-[0.84] tracking-[-0.04em] text-text"
        >
          <span className="block overflow-hidden pb-[0.1em]">
            <motion.span
              style={{ y: reduced ? '0%' : titleMaskY }}
              className="block"
            >
              {t('titleLead')}{locale === 'en' ? ' ' : null}
              {/* Caja de acento: se revela junto con el resto del título. */}
              <span className="bg-accent px-[0.06em] text-bg">
                {t('titleAccent')}
              </span>
            </motion.span>
          </span>
        </h2>

        {/* Grid de 3 columnas: ESCRIBIME / REDES / ESTADO (fade ligado al scroll). */}
        <div
          ref={gridRef}
          className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-[clamp(28px,4vw,56px)] pb-[clamp(48px,7vw,90px)]"
        >
          {/* Columna 1 — ESCRIBIME */}
          <motion.div
            style={reduced ? undefined : { opacity: col1Opacity, y: col1Y }}
            className="min-w-0"
          >
            <div aria-hidden="true" className={COLUMN_LABEL}>
              {t('writeMe')}
            </div>
            <address className="not-italic">
              <a
                href={`mailto:${contactInfo.email}`}
                className="inline-flex min-h-11 items-center rounded-lg border border-[var(--portfolio-border)] px-4 py-2 font-sans text-[clamp(14px,1.4vw,18px)] tracking-[-0.01em] text-[var(--portfolio-text-bright)] no-underline transition-[border-color,background,transform,color] duration-300 ease-signature hover:-translate-y-0.5 hover:border-[var(--portfolio-accent)] hover:bg-[var(--portfolio-surface-alt)] hover:text-[var(--portfolio-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--portfolio-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--portfolio-page)]"
              >
                {contactInfo.email}
              </a>
            </address>
          </motion.div>

          {/* Columna 2 — REDES */}
          <motion.div
            style={reduced ? undefined : { opacity: col2Opacity, y: col2Y }}
          >
            <div aria-hidden="true" className={COLUMN_LABEL}>
              {t('socials')}
            </div>
            <div className="flex flex-col gap-2.5">
              {socials.map((s) => {
                const Icon = socialIcons[s.id] ?? FiLink
                return (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t('ariaSocial', { name: s.label })}
                    className="inline-flex min-h-11 w-fit items-center gap-3 rounded-lg border border-[var(--portfolio-border)] px-4 py-2 font-sans text-[clamp(15px,1.4vw,18px)] font-semibold text-[var(--portfolio-text-strong)] no-underline transition-[border-color,background,transform,color] duration-300 ease-signature hover:-translate-y-0.5 hover:border-[var(--portfolio-accent)] hover:bg-[var(--portfolio-surface-alt)] hover:text-[var(--portfolio-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--portfolio-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--portfolio-page)] motion-reduce:transition-none"
                  >
                    <Icon aria-hidden="true" className="shrink-0 text-[19px] text-accent" />
                    {s.label} <span aria-hidden="true">↗</span>
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* Columna 3 — ESTADO */}
          <motion.div
            style={reduced ? undefined : { opacity: col3Opacity, y: col3Y }}
          >
            <div aria-hidden="true" className={COLUMN_LABEL}>
              {t('status')}
            </div>
            <p className="flex items-center gap-2.5 font-mono text-[14px] text-text">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full bg-accent animate-blink motion-reduce:animate-none"
              />
              {t('available')}
            </p>
            <p className="mt-3 font-mono text-[13px] text-faint">
              {t('localTime')}
              <span className="text-accent">{time}</span>
            </p>
          </motion.div>
        </div>

        {/* Barra de footer: absorbida dentro de la sección de contacto. */}
        <footer
          role="contentinfo"
          aria-label={t('ariaFooter')}
          className="relative flex flex-wrap items-center justify-between gap-4 border-t-[1.5px] border-border pt-5 pb-6 font-mono text-[11px] tracking-[0.06em] text-[var(--portfolio-text)]"
        >
          <motion.span
            aria-hidden="true"
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: reduced ? 0 : 0.7, ease: 'easeOut' }}
            className="pointer-events-none absolute -top-[1.5px] left-0 h-[1.5px] w-full origin-left bg-gradient-to-r from-accent via-accent/50 to-transparent"
          />
          <div className="flex items-center gap-3">
            <BsCodeSlash aria-hidden="true" className="shrink-0 text-[26px] text-accent" />
            <div>
              <p className="font-sans text-[15px] font-bold leading-tight tracking-[-0.02em] text-[var(--portfolio-text-strong)]">
                Luis Felipe <span className="text-accent">Mutis</span>
              </p>
              <p className="mt-1 font-sans text-[11px] leading-normal tracking-normal text-[var(--portfolio-text)]">
                © {year} {t('allRightsReserved')}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>{contactInfo.location.toUpperCase()}</span>
            <a
              href="#hero"
              onClick={(event) => {
                event.preventDefault()
                window.scrollTo({ top: 0, behavior: 'auto' })
                window.history.replaceState(null, '', '#hero')
              }} className="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--portfolio-border)] px-4 font-sans text-[12px] font-semibold tracking-normal text-[var(--portfolio-text-strong)] no-underline transition-[border-color,background,transform,color] hover:-translate-y-0.5 hover:border-[var(--portfolio-accent)] hover:bg-[var(--portfolio-surface-alt)] hover:text-[var(--portfolio-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--portfolio-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--portfolio-page)] motion-reduce:transition-none">
              {tRedesign('backToTop')}
              <FiArrowUp aria-hidden="true" className="text-[15px] transition-transform group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}

export default Contact

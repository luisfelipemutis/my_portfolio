'use client'

import { useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { FiArrowDownRight, FiArrowRight, FiLink } from 'react-icons/fi'
import { socials } from '@/data/contact/contact'
import { socialIcons } from '@/lib/portfolio-icons'
import Stats from '@/components/sections/Stats'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const PRIMARY_BUTTON =
  'inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-[var(--portfolio-accent-strong)] px-5 text-[12px] font-bold text-white no-underline transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--portfolio-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--portfolio-page)]'
const SECONDARY_BUTTON =
  'inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-[var(--portfolio-border)] px-5 text-[12px] font-semibold text-[var(--portfolio-text-strong)] no-underline transition-[border-color,background,transform] hover:-translate-y-0.5 hover:border-[var(--portfolio-accent)] hover:bg-[var(--portfolio-surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--portfolio-accent)]'

const PortfolioHero = () => {
  const t = useTranslations('redesign')
  const tHero = useTranslations('hero')
  const reducedMotion = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (reducedMotion) {
      video.pause()
      video.currentTime = 0
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => undefined)
      else video.pause()
    }, { threshold: 0.25 })

    observer.observe(video)
    return () => observer.disconnect()
  }, [reducedMotion])

  return (
    <div
      id="main-content"
      tabIndex={-1}
      className="flex min-h-[calc(100svh-var(--header-h))] scroll-mt-(--header-h) flex-col overflow-x-clip bg-[var(--portfolio-page)] text-[var(--portfolio-text-strong)] focus:outline-none"
    >
      <section
        id="hero"
        aria-label={tHero('ariaLabel')}
        className="relative mx-auto flex w-[calc(100%_-_clamp(40px,8vw,96px))] max-w-420 flex-1 flex-col pt-[clamp(18px,2.2vh,28px)] pb-[clamp(12px,1.8vh,20px)] max-[700px]:pt-4 max-[700px]:pb-3"
      >
        <div className="flex items-end justify-between border-b border-[var(--portfolio-border)] pb-3 max-[700px]:pb-2.5">
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--portfolio-accent)]">
            <span aria-hidden="true">[ 01 ]</span>{'  '}{tHero('sectionLabel')}
          </p>
          <span className="inline-flex items-center gap-2 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
            <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {tHero('available')}
          </span>
        </div>

        <div className="grid flex-1 items-center gap-[clamp(26px,3.2vw,48px)] py-[clamp(18px,2.8vh,32px)] lg:grid-cols-[0.86fr_1.14fr] max-[700px]:grid-cols-1 max-[700px]:content-center max-[700px]:gap-5 max-[700px]:py-5">
          <div className="relative z-10 max-w-[600px]">
            <p className="mb-3 text-[13px] font-medium text-[var(--portfolio-text-subtle)]">
              <span className="mr-2 text-[var(--portfolio-accent-hi)]">✦</span>{t('greeting')}
            </p>

            <h1 className="m-0 text-[clamp(48px,7.2vw,88px)] font-bold leading-[0.88] tracking-[-0.075em] text-[var(--portfolio-text-bright)] max-[700px]:text-[clamp(46px,13vw,72px)]">
              Felipe <span className="text-[var(--portfolio-accent)]">Mutis</span>
            </h1>
            <h2 className="mt-3 text-[clamp(18px,2.2vw,26px)] font-semibold tracking-[-0.035em] text-[var(--portfolio-text-strong)]">
              {t('role')}
            </h2>
            <p className="mt-3 max-w-[520px] text-[13px] leading-[1.65] text-[var(--portfolio-text)] max-[700px]:text-[12px]">
              {tHero('description')}
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <a className={PRIMARY_BUTTON} href="#contact">
                {t('hire')}<FiArrowRight aria-hidden="true" />
              </a>
              <a className={SECONDARY_BUTTON} href="#projects">
                {t('viewProjects')}<FiArrowDownRight aria-hidden="true" />
              </a>
            </div>

            <div className="mt-4 flex items-center gap-3 border-t border-[var(--portfolio-border-soft)] pt-3 text-[11px] text-[var(--portfolio-text-subtle)]">
              <span>{t('findMeOn')}</span>
              {socials.map((social) => {
                const Icon = socialIcons[social.id] ?? FiLink
                return (
                  <a
                    key={social.id}
                    className="inline-grid size-11 place-items-center rounded-lg border border-transparent text-[17px] text-[var(--portfolio-text-bright)] transition-[color,border-color,background,transform] hover:-translate-y-0.5 hover:border-[var(--portfolio-border)] hover:bg-[var(--portfolio-surface-alt)] hover:text-[var(--portfolio-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--portfolio-accent)]"
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                  >
                    <Icon aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[720px] justify-self-end max-[700px]:max-w-[520px]">
            <video
              ref={videoRef}
              src="/imgs/developer-coding-loop.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              controls={false}
              controlsList="nodownload noplaybackrate noremoteplayback"
              disablePictureInPicture
              onContextMenu={(event) => event.preventDefault()}
              aria-hidden="true"
              className="block aspect-[16/10] w-full select-none rounded-[16px] border border-[var(--portfolio-border)] bg-[#090e20] object-contain shadow-[0_24px_70px_rgb(0_0_0_/_18%)]"
            />
          </div>
        </div>

        <Stats />
      </section>
    </div>
  )
}

export default PortfolioHero

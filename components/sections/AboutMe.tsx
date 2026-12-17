'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { FiArrowUpRight, FiRefreshCw } from 'react-icons/fi'
import AsciiCanvas from '@/components/ui/AsciiCanvas'
import BackgroundCanvasImpl from '@/components/ui/BackgroundCanvasImpl'

const PortfolioAbout = () => {
  const t = useTranslations('redesign')
  const tAbout = useTranslations('about')
  const [showPhoto, setShowPhoto] = useState(false)

  return (
    <section
      id="redesign-about"
      aria-labelledby="redesign-about-title"
      className="relative isolate flex min-h-[calc(100svh-var(--header-h))] scroll-mt-(--header-h) flex-col border-t border-[var(--portfolio-border-soft)] bg-[var(--portfolio-surface)] px-[clamp(20px,4vw,48px)] pt-[38px] pb-[42px] max-[700px]:pt-7 max-[700px]:pb-[30px]"
    >
      <BackgroundCanvasImpl scope="section" />
      <div className="relative z-10 mx-auto flex w-full max-w-420 flex-1 flex-col">
        <p className="relative z-10 m-0 font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--portfolio-accent)]">
          <span aria-hidden="true">[ 02 ]</span>{'  '}{t('aboutTitle')}
        </p>

        <div className="relative z-10 grid flex-1 grid-cols-1 content-center items-center gap-[clamp(32px,6vw,88px)] py-[clamp(28px,5vw,64px)] min-[701px]:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
          <div className="w-full max-w-[380px] justify-self-center min-[701px]:justify-self-start">
            <div className="relative aspect-[4/5] w-full [perspective:1400px]">
              <div className={`relative h-full w-full transform-3d transition-transform duration-700 ease-wipe motion-reduce:transition-none ${showPhoto ? 'transform-[rotateY(180deg)]' : ''}`}>
                <div aria-hidden={showPhoto} className="absolute inset-0 overflow-hidden rounded-2xl border border-[var(--portfolio-border)] bg-[var(--portfolio-card)] shadow-[0_20px_50px_rgb(0_0_0_/_12%)] backface-hidden">
                  <AsciiCanvas imageUrl="/imgs/profile_cut.png" fallbackImageUrl="/imgs/profile.jpeg" paused={showPhoto} />
                  <span aria-hidden="true" className="pointer-events-none absolute top-4 left-4 rounded-md border border-[var(--portfolio-border)] bg-[var(--portfolio-overlay-background)] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[var(--portfolio-accent)]">{'// ASCII'}</span>
                </div>
                <div aria-hidden={!showPhoto} className="absolute inset-0 overflow-hidden rounded-2xl border border-[var(--portfolio-border)] bg-[var(--portfolio-card)] backface-hidden transform-[rotateY(180deg)]">
                  <Image src="/imgs/profile_cut.png" alt={tAbout('photoAlt')} fill sizes="(min-width: 701px) 380px, (max-width: 430px) 90vw, 380px" className="object-cover object-center" />
                  <span aria-hidden="true" className="pointer-events-none absolute top-4 left-4 rounded-md border border-white/20 bg-black/60 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.12em] text-white">{tAbout('photoTag')}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowPhoto((current) => !current)}
                aria-pressed={showPhoto}
                aria-label={showPhoto ? tAbout('flip.toAscii') : tAbout('flip.toPhoto')}
                title={showPhoto ? tAbout('flip.toAscii') : tAbout('flip.toPhoto')}
                className="absolute right-4 bottom-4 z-10 inline-flex size-11 items-center justify-center rounded-xl border border-[var(--portfolio-accent)] bg-[var(--portfolio-accent-strong)] text-white shadow-[0_8px_24px_rgb(100_80_240_/_25%)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--portfolio-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--portfolio-surface)] motion-reduce:transition-none"
              >
                <FiRefreshCw aria-hidden="true" className="text-[19px]" />
              </button>
            </div>
            <span aria-hidden="true" className="mt-3 block font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--portfolio-faint)]">LUIS_M.JPG</span>
          </div>

          <div className="max-w-[680px]">
            <h2 id="redesign-about-title" className="text-balance text-[clamp(28px,3.8vw,48px)] font-bold leading-[1.1] tracking-[-0.045em] text-[var(--portfolio-text-strong)]">
              {tAbout('headlineMain')} <em className="text-[var(--portfolio-accent)] not-italic">{tAbout('headlineSub')}</em>
            </h2>
            <div className="mt-6 grid gap-4 text-[clamp(13px,1.1vw,15px)] leading-[1.85] text-[var(--portfolio-text)]">
              <p>{tAbout('description1')}</p>
              <p>{tAbout('description2')}</p>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a href="#formacion" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[9px] bg-[var(--portfolio-accent-strong)] px-4 text-[12px] font-bold text-white no-underline transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--portfolio-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--portfolio-surface)] motion-reduce:transition-none">
                {t('moreAbout')}<FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PortfolioAbout

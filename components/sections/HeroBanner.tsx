'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { FiArrowDownRight, FiArrowRight, FiAward, FiCode, FiLink } from 'react-icons/fi'
import { socials } from '@/data/contact/contact'
import { techs } from '@/data/stack/stack'
import { socialIcons } from '@/lib/portfolio-icons'
import Stats from '@/components/sections/Stats'

const PRIMARY_BUTTON =
  'inline-flex min-h-[43px] items-center justify-center gap-3 rounded-[9px] border border-transparent bg-[linear-gradient(110deg,#876dff,#6554e8)] px-[19px] text-[12px] font-bold text-white no-underline shadow-[0_8px_26px_rgb(100_80_240_/_23%)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgb(100_80_240_/_34%)]'
const SECONDARY_BUTTON =
  'inline-flex min-h-[43px] shrink-0 items-center justify-center gap-[9px] rounded-[9px] border border-[var(--portfolio-border)] px-[17px] text-[11px] font-semibold text-[var(--portfolio-text-strong)] no-underline transition-[border-color,background,transform] hover:-translate-y-0.5 hover:border-[var(--portfolio-accent)] hover:bg-[var(--portfolio-surface-alt)]'

const PortfolioHero = () => {
  const t = useTranslations('redesign')
  const tHero = useTranslations('hero')
  const tAbout = useTranslations('about')

  return (
    <div id="main-content" tabIndex={-1} className="flex min-h-[calc(100svh-var(--header-h))] scroll-mt-(--header-h) flex-col overflow-x-clip bg-[var(--portfolio-page)] text-[var(--portfolio-text-strong)] focus:outline-none">
      <section className="relative mx-auto grid min-h-[425px] w-[calc(100%_-_clamp(40px,8vw,96px))] max-w-420 flex-1 grid-cols-[1.02fr_0.98fr] grid-rows-[auto_1fr] items-center gap-6 overflow-hidden pt-[38px] pb-[22px] max-[980px]:min-h-[385px] max-[700px]:grid-cols-1 max-[700px]:grid-rows-none max-[700px]:gap-1 max-[700px]:pt-[27px] max-[700px]:pb-[18px]" id="redesign-home" aria-label={tHero('ariaLabel')}>
        <div className="col-span-2 flex flex-wrap items-center justify-between gap-3 max-[700px]:col-span-1 max-[700px]:mb-5">
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--portfolio-accent)]">
            <span aria-hidden="true">[ 01 ]</span>{'  '}{tHero('sectionLabel')}
          </p>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-[10px] font-semibold leading-tight text-emerald-800 dark:text-emerald-300">
            <span className="size-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
            {tHero('available')}
          </span>
        </div>
        <div className="relative z-[1] max-w-[610px] py-4 pb-[26px] max-[700px]:pt-2 max-[700px]:pb-0">
          <p className="mb-5 inline-flex items-center gap-2 rounded-[7px] border border-[var(--portfolio-border-soft)] bg-[var(--portfolio-card-strong)] px-[11px] py-[7px] text-[12px] text-[var(--portfolio-text-subtle)]"><span className="text-[var(--portfolio-accent-hi)]">✦</span>{t('greeting')}</p>
          <h1 className="m-0 max-w-[700px] text-[clamp(46px,7.4vw,86px)] font-bold leading-[0.99] tracking-[-0.075em] text-[var(--portfolio-text-bright)] max-[700px]:max-w-[520px] max-[700px]:text-[clamp(48px,13vw,78px)] max-[380px]:text-[45px]">Felipe <span className="text-[var(--portfolio-accent)]">Mutis</span></h1>
          <h2 className="mt-[11px] text-[clamp(18px,2.3vw,26px)] font-semibold tracking-[-0.04em] text-[var(--portfolio-text-strong)]">{t('role')}</h2>
          <p className="mt-[17px] max-w-[460px] text-[13px] leading-[1.85] text-[var(--portfolio-text)] max-[700px]:max-w-[530px]">{tHero('description')}</p>
          <div className="mt-[21px] flex flex-wrap gap-3">
            <a className={PRIMARY_BUTTON} href="#contacto">{t('hire')}<FiArrowRight aria-hidden="true" /></a>
            <a className={SECONDARY_BUTTON} href="#redesign-projects">{t('viewProjects')}<FiArrowDownRight aria-hidden="true" /></a>
          </div>
          <div className="mt-[21px] flex items-center gap-[13px] text-[11px] text-[var(--portfolio-text-subtle)]">
            <span>{t('findMeOn')}</span>
            {socials.map((social) => {
              const Icon = socialIcons[social.id] ?? FiLink
              return (
                <a key={social.id} className="inline-grid size-[22px] place-items-center text-[17px] text-[var(--portfolio-text-bright)] transition-[color,transform] hover:-translate-y-0.5 hover:text-[var(--portfolio-accent)]" href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
                  <Icon aria-hidden="true" />
                </a>
              )
            })}
          </div>
        </div>

        <div className="relative mx-auto min-h-[360px] w-full max-w-[480px] self-stretch max-[700px]:min-h-[310px] max-[700px]:max-w-[400px]">
          <div aria-hidden="true" className="absolute top-[15%] left-[7%] h-[105px] w-[100px] opacity-40 [background-image:radial-gradient(#68708a_1.5px,transparent_1.5px)] [background-size:14px_14px]" />
          <div aria-hidden="true" className="absolute top-1/2 left-1/2 aspect-square w-[min(75%,360px)] -translate-x-1/2 -translate-y-[48%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#a493ff_0,#725fe6_56%,#4b3bb2_100%)] shadow-[0_0_90px_rgb(110_91_233_/_23%)] max-[700px]:w-[min(70%,290px)]" />
          <div className="pointer-events-none absolute top-1/2 left-1/2 z-[1] aspect-square w-[min(75%,360px)] -translate-x-1/2 -translate-y-[48%] max-[700px]:w-[min(70%,290px)]">
            <div className="absolute bottom-0 left-1/2 h-[103%] w-[64%] -translate-x-1/2 max-[700px]:w-[68%]">
              <Image src="/imgs/profile_cut.png" alt={tAbout('photoAlt')} fill priority sizes="(max-width: 700px) 50vw, 230px" className="object-contain object-bottom" />
            </div>
          </div>
          <div className="absolute top-[45%] left-[5%] z-0 grid w-[27%] grid-cols-[auto_1fr] items-center gap-x-2 gap-y-1 rounded-xl border border-[var(--portfolio-overlay-border)] bg-[var(--portfolio-overlay-background)] px-[15px] py-[13px] shadow-[0_14px_35px_rgb(0_0_0_/_24%)] backdrop-blur-[14px] max-[700px]:left-[2%] max-[380px]:gap-x-1.5 max-[380px]:px-2.5">
            <FiAward className="row-span-2 text-[17px] text-[var(--portfolio-accent)]" aria-hidden="true" />
            <strong className="text-[20px] leading-none text-[var(--portfolio-accent)]">5+</strong>
            <span className="col-span-2 text-[10px] leading-tight text-[var(--portfolio-text-subtle)]">{t('experience')}</span>
          </div>
          <div className="absolute right-[5%] bottom-[19%] z-0 grid w-[27%] translate-x-[18px] grid-cols-[auto_1fr] items-center gap-x-2 gap-y-1 rounded-xl border border-[var(--portfolio-overlay-border)] bg-[var(--portfolio-overlay-background)] px-[15px] py-[13px] shadow-[0_14px_35px_rgb(0_0_0_/_24%)] backdrop-blur-[14px] max-[700px]:right-[2%] max-[380px]:gap-x-1.5 max-[380px]:px-2.5">
            <FiCode className="row-span-2 text-[17px] text-[var(--portfolio-accent)]" aria-hidden="true" />
            <strong className="text-[20px] leading-none text-[var(--portfolio-accent)]">{String(techs.length).padStart(2, '0')}</strong>
            <span className="col-span-2 text-[10px] leading-tight text-[var(--portfolio-text-subtle)]">{t('technologyCount')}</span>
          </div>
        </div>
      </section>
      <Stats />
    </div>
  )
}

export default PortfolioHero

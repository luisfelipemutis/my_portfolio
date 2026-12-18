'use client'

import { useLocale, useTranslations } from 'next-intl'
import { FiAward, FiClock, FiCode, FiMapPin } from 'react-icons/fi'
import { techs } from '@/data/stack/stack'
import { useLocalClock } from '@/hooks'

const Stats = () => {
  const t = useTranslations('redesign')
  const tHero = useTranslations('hero')
  const locale = useLocale()
  const time = useLocalClock(locale)

  const items = [
    { icon: FiAward, value: '5+', label: t('experience') },
    { icon: FiCode, value: String(techs.length).padStart(2, '0'), label: t('technologyCount') },
    { icon: FiMapPin, value: t('locationValue'), label: t('location') },
    { icon: FiClock, value: time, label: tHero('localTime') },
  ]

  return (
    <section
      className="mx-auto mb-[clamp(16px,2.5vh,28px)] grid w-full max-w-420 grid-cols-2 items-center rounded-xl border border-[var(--portfolio-border)] bg-[var(--portfolio-card)] px-2 py-2 shadow-[0_14px_36px_rgb(0_0_0_/_9%)] min-[701px]:grid-cols-4 max-[700px]:mb-5"
      aria-label={t('summaryAria')}
    >
      {items.map(({ icon: Icon, value, label }, index) => (
        <div
          key={label}
          className={`flex min-h-[76px] min-w-0 items-center justify-center gap-3 px-3 py-2 max-[700px]:min-h-[72px] ${index < items.length - 1 ? 'border-r border-[var(--portfolio-border)]' : ''} ${index === 1 ? 'max-[700px]:border-r-0' : ''} ${index >= 2 ? 'max-[700px]:border-t max-[700px]:border-[var(--portfolio-border)]' : ''}`}
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--portfolio-border)] bg-[var(--portfolio-surface-alt)] text-[17px] text-[var(--portfolio-accent)]">
            <Icon aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <strong className="block text-[clamp(18px,2vw,25px)] font-bold leading-none tracking-[-0.035em] tabular-nums text-[var(--portfolio-text-bright)]">
              {value}
            </strong>
            <span className="mt-2 block text-[clamp(10px,0.8vw,12px)] leading-tight text-[var(--portfolio-text)]">
              {label}
            </span>
          </div>
        </div>
      ))}
    </section>
  )
}

export default Stats

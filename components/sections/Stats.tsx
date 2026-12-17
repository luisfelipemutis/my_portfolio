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
    <section className="mx-auto mt-[clamp(16px,2vw,28px)] mb-[clamp(28px,4vw,48px)] w-[calc(100%_-_clamp(40px,8vw,96px))] max-w-420 rounded-2xl border border-[var(--portfolio-border)] bg-[var(--portfolio-stats-background)] px-2 py-3 shadow-[0_12px_30px_rgb(0_0_0_/_8%)] max-[700px]:mt-4 max-[700px]:mb-7 max-[700px]:py-1" aria-label={t('summaryAria')}>
      <div className="grid grid-cols-2 min-[701px]:grid-cols-4">
        {items.map(({ icon: Icon, value, label }, index) => (
          <div
            key={label}
            className={`flex min-h-[88px] min-w-0 items-center justify-center gap-[clamp(10px,1.3vw,16px)] px-[clamp(12px,1.5vw,24px)] py-4 max-[700px]:min-h-[78px] max-[700px]:justify-start max-[700px]:px-3 max-[700px]:py-3 ${index < items.length - 1 ? 'border-r border-[var(--portfolio-border)]' : ''} ${index === 1 ? 'max-[700px]:border-r-0' : ''} ${index >= 2 ? 'max-[700px]:border-t max-[700px]:border-[var(--portfolio-border)]' : ''}`}
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-[var(--portfolio-border)] bg-[var(--portfolio-card-strong)] text-[21px] text-[var(--portfolio-accent)] max-[700px]:size-10 max-[700px]:text-[19px]">
              <Icon aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <strong className="block text-[clamp(16px,1.6vw,23px)] font-bold leading-[1.15] tracking-[-0.03em] tabular-nums text-[var(--portfolio-text-bright)]">{value}</strong>
              <span className="mt-1.5 block text-[clamp(11px,0.9vw,13px)] leading-snug text-[var(--portfolio-text)]">{label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats

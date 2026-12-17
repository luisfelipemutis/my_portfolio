'use client'

import { useEffect, useTransition } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/navigation'
import clsx from 'clsx'

type Locale = 'es' | 'en'

const CONTACT_SCROLL_KEY = 'portfolio:locale-contact-scroll'
const SCROLL_RESTORE_TIMEOUT_MS = 30_000

type ContactScrollPosition = {
  locale: Locale
  pathname: string
  anchor: 'contact' | 'footer'
  edge: 'top' | 'bottom'
  offset: number
  timestamp: number
}

const LOCALES: ReadonlyArray<{ code: Locale; label: string }> = [
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
]

function saveContactScrollPosition(locale: Locale, pathname: string) {
  const contact = document.getElementById('contacto')
  const bounds = contact?.getBoundingClientRect()
  if (!contact || !bounds || bounds.top >= window.innerHeight || bounds.bottom <= 0) return

  const footerBounds = contact.querySelector('footer')?.getBoundingClientRect()
  const footerVisible = footerBounds && footerBounds.top < window.innerHeight && footerBounds.bottom > 0
  const anchorBounds = footerVisible ? footerBounds : bounds
  const edge = footerVisible && footerBounds.bottom <= window.innerHeight ? 'bottom' : 'top'
  const position: ContactScrollPosition = {
    locale,
    pathname,
    anchor: footerVisible ? 'footer' : 'contact',
    edge,
    offset: edge === 'bottom' ? anchorBounds.bottom : anchorBounds.top,
    timestamp: Date.now(),
  }
  try {
    sessionStorage.setItem(CONTACT_SCROLL_KEY, JSON.stringify(position))
  } catch {
    // La navegación sigue funcionando si el almacenamiento no está disponible.
  }
}

type LanguageToggleProps = {
  variant?: 'default' | 'redesign'
}

export default function LanguageToggle({ variant = 'default' }: LanguageToggleProps) {
  const locale = useLocale()
  const t = useTranslations('nav')
  const pathname = usePathname()
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    let position: ContactScrollPosition | null = null
    try {
      const stored = sessionStorage.getItem(CONTACT_SCROLL_KEY)
      if (!stored) return
      position = JSON.parse(stored) as ContactScrollPosition
      if (Date.now() - position.timestamp > SCROLL_RESTORE_TIMEOUT_MS) {
        sessionStorage.removeItem(CONTACT_SCROLL_KEY)
        return
      }
      if (position.locale !== locale || position.pathname !== pathname) return
    } catch {
      return
    }

    const saved = position
    let secondFrame = 0
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        const contact = document.getElementById('contacto')
        const anchor = saved.anchor === 'footer' ? contact?.querySelector('footer') : contact
        if (!anchor) return
        try {
          sessionStorage.removeItem(CONTACT_SCROLL_KEY)
        } catch {
          // El scroll se restaura igualmente si no se puede limpiar el almacenamiento.
        }
        const bounds = anchor.getBoundingClientRect()
        const edge = saved.edge === 'bottom' ? bounds.bottom : bounds.top
        window.scrollTo({ top: window.scrollY + edge - saved.offset, behavior: 'instant' })
      })
    })
    return () => {
      cancelAnimationFrame(firstFrame)
      cancelAnimationFrame(secondFrame)
    }
  }, [locale, pathname])

  const switchTo = (next: Locale) => {
    if (next === locale) return

    saveContactScrollPosition(next, pathname)

    startTransition(() => {
      router.replace(pathname, { locale: next, scroll: false })
    })
  }

  return (
    <div
      role="group"
      aria-label={t('changeLanguage')}
      className={clsx(
        'inline-flex border-[1.5px] font-mono text-[12px] leading-none',
        variant === 'redesign' ? 'border-[var(--portfolio-border)]' : 'border-border',
      )}
    >
      {LOCALES.map(({ code, label }, index) => {
        const active = code === locale
        return (
          <button
            key={code}
            type="button"
            onClick={() => switchTo(code)}
            disabled={isPending}
            aria-pressed={active}
            className={clsx(
              'px-2 py-1.5 transition-colors duration-300 ease-signature focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset',
              variant === 'redesign'
                ? 'focus-visible:ring-[var(--portfolio-accent)]'
                : 'focus-visible:ring-accent',
              index > 0 &&
                (variant === 'redesign'
                  ? 'border-l-[1.5px] border-[var(--portfolio-border)]'
                  : 'border-l-[1.5px] border-border'),
              active
                ? variant === 'redesign'
                  ? 'bg-[var(--portfolio-accent-strong)] font-bold text-white'
                  : 'bg-accent font-bold text-bg'
                : variant === 'redesign'
                  ? 'text-[var(--portfolio-muted)] hover:text-[var(--portfolio-text-strong)]'
                  : 'text-muted hover:text-text',
            )}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}

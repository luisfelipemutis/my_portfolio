'use client'

import { Fade as Hamburger } from 'hamburger-react'
import { useEffect, useRef, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'
import { FiArrowDown } from 'react-icons/fi'
import { BsCodeSlash } from 'react-icons/bs'
import ThemeToggle from '@/components/ui/ThemeToggle'
import LanguageToggle from '@/components/ui/LanguageToggle'
import { useScramble } from '@/hooks/useScramble'

const CV_BUTTON =
  'inline-flex shrink-0 items-center justify-center gap-[9px] rounded-[9px] border border-[var(--portfolio-border)] px-[13px] py-[10px] text-[11px] font-semibold text-[var(--portfolio-text-strong)] no-underline transition-[border-color,background,transform] hover:-translate-y-0.5 hover:border-[var(--portfolio-accent)] hover:bg-[var(--portfolio-surface-alt)] max-[700px]:px-[10px] max-[700px]:py-2 max-[700px]:text-[10px] max-[380px]:gap-[5px] max-[380px]:text-[9px]'

type NavLabelKey = 'about' | 'skills' | 'projects' | 'education' | 'contact'
type NavItem = { href: string; labelKey: NavLabelKey }

const NAV_ITEMS: readonly NavItem[] = [
  { href: '#about', labelKey: 'about' },
  { href: '#stack', labelKey: 'skills' },
  { href: '#projects', labelKey: 'projects' },
  { href: '#education', labelKey: 'education' },
  { href: '#contact', labelKey: 'contact' },
] as const

interface NavLinkProps {
  href: string
  label: string
  active?: boolean
  onNavigate?: () => void
  ref?: React.Ref<HTMLAnchorElement>
}

function NavLink({ href, label, active = false, onNavigate, ref }: NavLinkProps) {
  const { text, trigger } = useScramble(label.toUpperCase())

  return (
    <a
      ref={ref}
      href={href}
      aria-label={label}
      aria-current={active ? 'page' : undefined}
      onMouseEnter={trigger}
      onFocus={trigger}
      onClick={onNavigate}
      className={`group relative inline-flex items-center py-2 font-sans text-[12px] font-medium tracking-[0.02em] no-underline transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--portfolio-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--portfolio-header)] max-[700px]:text-[13px] ${active ? 'text-[var(--portfolio-accent)]' : 'text-[var(--portfolio-text-subtle)] hover:text-[var(--portfolio-accent)]'}`}
    >
      <span aria-hidden>{text}</span>
      <span
        aria-hidden
        className={`pointer-events-none absolute bottom-1 left-0 h-0.5 w-full origin-left rounded-sm bg-[var(--portfolio-accent-strong)] transition-transform duration-300 ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100'}`}
      />
    </a>
  )
}

interface CvButtonProps {
  href: string
  label: string
  onNavigate?: () => void
}

function CvButton({ href, label, onNavigate }: CvButtonProps) {
  return (
    <a href={href} download onClick={onNavigate} aria-label={label} className={`group ${CV_BUTTON}`}>
      {label}<FiArrowDown aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5" />
    </a>
  )
}

export default function NavBar() {
  const locale = useLocale()
  const pathname = usePathname()
  const t = useTranslations('redesign')
  const tNav = useTranslations('nav')
  const [isOpen, setIsOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const hamburgerWrapRef = useRef<HTMLDivElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const cvHref = `/cv/luis-felipe-mutis-cv-${locale}.pdf`
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`
  const sectionHref = (href: string) => isHome ? href : `/${locale}${href}`
  const navLabel = (labelKey: NavLabelKey) =>
    labelKey === 'education' ? tNav('education') : t(`navigation.${labelKey}`)

  useEffect(() => {
    if (!isOpen) return
    firstLinkRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        hamburgerWrapRef.current
          ?.querySelector<HTMLElement>('.hamburger-react')
          ?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  useEffect(() => {
    hamburgerWrapRef.current
      ?.querySelector('.hamburger-react')
      ?.setAttribute('aria-controls', 'redesign-nav-menu')
  }, [])

  useEffect(() => {
    const header = headerRef.current
    if (!header) return

    const setHeaderHeight = () => {
      const menu = mobileMenuRef.current
      const menuHeight = menu && menu.offsetHeight > 0
        ? menu.offsetHeight + parseFloat(getComputedStyle(menu).marginTop || '0')
        : 0
      document.documentElement.style.setProperty('--header-h', `${header.offsetHeight - menuHeight}px`)
    }
    const resizeObserver = new ResizeObserver(setHeaderHeight)
    resizeObserver.observe(header)
    setHeaderHeight()
    return () => resizeObserver.disconnect()
  }, [])

  const closeMenu = () => setIsOpen(false)

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 z-50 w-full border-b border-[var(--portfolio-border-soft)] bg-[var(--portfolio-header)] px-[clamp(22px,5vw,68px)] py-4 shadow-[0_8px_24px_rgb(0_0_0_/_8%)] max-[700px]:px-[17px] max-[700px]:py-[13px]"
    >
      <a
        href="#main-content"
        className="sr-only rounded-md focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-[var(--portfolio-card)] focus:px-4 focus:py-2 focus:text-[12px] focus:text-[var(--portfolio-text-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--portfolio-accent)]"
      >
        {tNav('skipToContent')}
      </a>

      <nav aria-label={tNav('primaryNavigation')} id="redesign-nav-menu">
        <div className="flex items-center justify-between gap-6">
          <a
            href={sectionHref('#hero')}
            onClick={(event) => {
              if (isHome && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                event.preventDefault()
                closeMenu()
                window.scrollTo({ top: 0, behavior: 'auto' })
                window.history.replaceState(null, '', '#hero')
              }
            }}
            aria-label="Luis Mutis"
            className="inline-flex shrink-0 items-center gap-[9px] text-[15px] font-bold tracking-[-0.035em] text-[var(--portfolio-text-bright)] no-underline transition-colors hover:text-[var(--portfolio-accent)] max-[700px]:text-[13px]"
          >
            <span className="inline-grid size-[29px] place-items-center text-[22px] text-[var(--portfolio-accent)]"><BsCodeSlash aria-hidden="true" /></span>
            <span>Luis Felipe <b className="font-bold text-[var(--portfolio-accent)]">Mutis</b></span>
          </a>

          <ul className="hidden items-center gap-[clamp(14px,2.2vw,32px)] min-[1024px]:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <NavLink href={sectionHref(item.href)} label={navLabel(item.labelKey)} />
              </li>
            ))}
          </ul>

          <div className="hidden shrink-0 items-center gap-3 min-[1024px]:flex">
            <ThemeToggle />
            <LanguageToggle variant="redesign" />
            <CvButton href={cvHref} label={t('download')} />
          </div>

          <div ref={hamburgerWrapRef} className="flex items-center min-[1024px]:hidden">
            <Hamburger
              toggled={isOpen}
              toggle={setIsOpen}
              size={22}
              rounded
              color="var(--portfolio-text-strong)"
              label={isOpen ? tNav('closeMenu') : tNav('openMenu')}
            />
          </div>
        </div>

        {isOpen && (
          <div ref={mobileMenuRef} className="mt-4 flex flex-col gap-5 border-t border-[var(--portfolio-border)] pt-4 min-[1024px]:hidden">
            <ul className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, index) => (
                <li key={item.href}>
                  <NavLink
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={sectionHref(item.href)}
                    label={navLabel(item.labelKey)}
                    onNavigate={closeMenu}
                  />
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4 border-t border-[var(--portfolio-border-soft)] pt-4">
              <ThemeToggle />
              <LanguageToggle variant="redesign" />
              <CvButton href={cvHref} label={t('download')} onNavigate={closeMenu} />
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

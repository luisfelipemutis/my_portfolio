'use client'

import { useCallback, useEffect, useRef, useState, type ReactElement } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import { useReducedMotion } from '@/hooks/useReducedMotion'

// Adaptado de Apple Cards Carousel de Aceternity UI. El diálogo lo gestiona el consumidor.
interface CarouselProps {
  items: ReactElement[]
  id: string
  label: string
  previousLabel: string
  nextLabel: string
}

export function Carousel({ items, id, label, previousLabel, nextLabel }: CarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const reducedMotion = useReducedMotion()

  const checkScrollability = useCallback(() => {
    const carousel = carouselRef.current
    if (!carousel) return
    setCanScrollLeft(carousel.scrollLeft > 1)
    setCanScrollRight(carousel.scrollLeft < carousel.scrollWidth - carousel.clientWidth - 1)
  }, [])

  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel) return

    const observer = new ResizeObserver(checkScrollability)
    observer.observe(carousel)
    if (carousel.firstElementChild) observer.observe(carousel.firstElementChild)
    checkScrollability()
    return () => observer.disconnect()
  }, [checkScrollability, items.length])

  const scroll = (direction: -1 | 1) => {
    const carousel = carouselRef.current
    const track = carousel?.firstElementChild
    const firstItem = track?.firstElementChild
    if (!carousel || !track || !(firstItem instanceof HTMLElement)) return
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    carousel.scrollBy({
      left: direction * (firstItem.offsetWidth + gap),
      behavior: reducedMotion ? 'instant' : 'smooth',
    })
  }

  const controlClass = 'grid size-11 place-items-center rounded-full border border-[var(--portfolio-border)] bg-[var(--portfolio-card)] text-[var(--portfolio-text-strong)] transition-colors hover:border-[var(--portfolio-accent)] hover:text-[var(--portfolio-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--portfolio-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--portfolio-page)] disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none'

  return (
    <div role="region" aria-label={label} className="relative w-full">
      <div
        id={id}
        ref={carouselRef}
        onScroll={checkScrollability}
        className="w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex w-max gap-4 px-1 sm:gap-6">
          {items.map((item, index) => (
            <div key={item.key ?? index} className="w-[min(82vw,320px)] shrink-0 snap-start sm:w-[360px] lg:w-[400px]">
              {item}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex justify-end gap-2">
        <button type="button" className={controlClass} onClick={() => scroll(-1)} disabled={!canScrollLeft} aria-label={previousLabel} aria-controls={id}>
          <FiArrowLeft aria-hidden="true" className="text-lg" />
        </button>
        <button type="button" className={controlClass} onClick={() => scroll(1)} disabled={!canScrollRight} aria-label={nextLabel} aria-controls={id}>
          <FiArrowRight aria-hidden="true" className="text-lg" />
        </button>
      </div>
    </div>
  )
}

interface CardProps {
  src: string
  title: string
  category: string
  stack: string
  label: string
  layoutId?: string
  onClick: () => void
}

export function Card({ src, title, category, stack, label, layoutId, onClick }: CardProps) {
  return (
    <motion.button
      type="button"
      layoutId={layoutId}
      onClick={onClick}
      aria-label={label}
      aria-haspopup="dialog"
      className="group relative flex h-[390px] w-full flex-col overflow-hidden rounded-xl border border-[var(--portfolio-border)] bg-[var(--portfolio-card)] text-left transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[var(--portfolio-accent)] hover:shadow-[0_18px_40px_rgb(0_0_0_/_18%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--portfolio-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--portfolio-page)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:h-[480px]"
    >
      <Image src={src} alt="" fill sizes="(max-width: 640px) 82vw, (max-width: 1024px) 360px, 400px" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/30 to-black/90" />
      <span className="relative z-10 block p-6 sm:p-8">
        <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-white/85">{category}</span>
        <span className="mt-2 block text-balance text-[clamp(22px,2.4vw,30px)] font-bold leading-tight tracking-[-0.035em] text-white">{title}</span>
      </span>
      <span className="relative z-10 mt-auto flex w-full items-end justify-between gap-4 p-6 sm:p-8">
        <span className="text-sm leading-relaxed text-white">{stack}</span>
        <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-lg border border-white/40 bg-black/50 text-white transition-[border-color,background,transform] group-hover:-translate-y-0.5 group-hover:border-[var(--portfolio-accent)] group-hover:bg-[var(--portfolio-accent-strong)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
          <FiArrowUpRight className="text-lg" />
        </span>
      </span>
    </motion.button>
  )
}

'use client'

import { useEffect, useRef } from 'react'
import { useTheme } from 'next-themes'
import { useMounted, useReducedMotion } from '@/hooks'

const GRID_SPACING = 42
const INFLUENCE_RADIUS = 175
const FOLLOW_SPEED = 0.1
const SETTLED_THRESHOLD = 0.4
const BASE_DOT_RADIUS = 1
const HOVER_DOT_RADIUS_GAIN = 1.9
const HOVER_ALPHA_MIN = 0.05
const HOVER_ALPHA_DARK_MAX = 0.62
const HOVER_ALPHA_LIGHT_MAX = 0.55
const BASE_DARK_DOT = 'rgba(237,232,225,0.045)'
const BASE_LIGHT_DOT = 'rgba(26,23,20,0.045)'
const FALLBACK_ACCENT_RGB = '161,148,255'

type CanvasScope = 'viewport' | 'section'

interface Point {
  x: number
  y: number
}

interface BackgroundCanvasImplProps {
  scope?: CanvasScope
}

const getAccentRgb = () => {
  const hex = getComputedStyle(document.documentElement)
    .getPropertyValue('--portfolio-accent')
    .trim()
    .match(/^#([\da-f]{3}|[\da-f]{6})$/i)?.[1]

  if (!hex) return FALLBACK_ACCENT_RGB

  const normalized = hex.length === 3 ? [...hex].map((digit) => digit + digit).join('') : hex
  return [0, 2, 4].map((index) => Number.parseInt(normalized.slice(index, index + 2), 16)).join(',')
}

export default function BackgroundCanvasImpl({ scope = 'viewport' }: BackgroundCanvasImplProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { resolvedTheme } = useTheme()
  const mounted = useMounted()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!mounted) return

    const canvas = canvasRef.current
    const section = scope === 'section' ? canvas?.parentElement : null
    const context = canvas?.getContext('2d')
    if (!canvas || !context || (scope === 'section' && !section)) return

    const isDark = resolvedTheme === 'dark'
    const baseDotColor = isDark ? BASE_DARK_DOT : BASE_LIGHT_DOT
    const hoverAlphaMax = isDark ? HOVER_ALPHA_DARK_MAX : HOVER_ALPHA_LIGHT_MAX
    const accentRgb = getAccentRgb()
    const points: Point[] = []
    const offscreenPosition = -INFLUENCE_RADIUS * 2
    const target = { x: offscreenPosition, y: offscreenPosition }
    const cursor = { ...target }
    let animationFrame: number | null = null
    let width = 0
    let height = 0
    let visible = true

    const buildGrid = () => {
      const bounds = section?.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      width = bounds?.width ?? window.innerWidth
      height = bounds?.height ?? window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)

      points.length = 0
      const columns = Math.ceil(width / GRID_SPACING) + 1
      const rows = Math.ceil(height / GRID_SPACING) + 1
      for (let column = 0; column < columns; column += 1) {
        for (let row = 0; row < rows; row += 1) {
          points.push({ x: column * GRID_SPACING, y: row * GRID_SPACING })
        }
      }
    }

    const draw = () => {
      animationFrame = null
      cursor.x += (target.x - cursor.x) * FOLLOW_SPEED
      cursor.y += (target.y - cursor.y) * FOLLOW_SPEED
      context.clearRect(0, 0, width, height)

      for (const point of points) {
        const distance = Math.hypot(point.x - cursor.x, point.y - cursor.y)
        const proximity = distance < INFLUENCE_RADIUS ? 1 - distance / INFLUENCE_RADIUS : 0
        const intensity = proximity * proximity
        const radius = BASE_DOT_RADIUS + intensity * HOVER_DOT_RADIUS_GAIN

        context.beginPath()
        context.arc(point.x, point.y, radius, 0, Math.PI * 2)
        context.fillStyle = intensity > 0
          ? `rgba(${accentRgb}, ${HOVER_ALPHA_MIN + intensity * hoverAlphaMax})`
          : baseDotColor
        context.fill()
      }

      if (
        Math.abs(target.x - cursor.x) < SETTLED_THRESHOLD &&
        Math.abs(target.y - cursor.y) < SETTLED_THRESHOLD
      ) return

      animationFrame = window.requestAnimationFrame(draw)
    }

    const scheduleDraw = () => {
      if (animationFrame === null && visible) animationFrame = window.requestAnimationFrame(draw)
    }

    const updatePointer = (clientX: number, clientY: number) => {
      if (section) {
        const bounds = section.getBoundingClientRect()
        target.x = clientX - bounds.left
        target.y = clientY - bounds.top
      } else {
        target.x = clientX
        target.y = clientY
      }
      scheduleDraw()
    }

    const handleMouseMove = (event: MouseEvent) => updatePointer(event.clientX, event.clientY)
    const handleTouch = (event: TouchEvent) => {
      const touch = event.touches[0]
      if (touch) updatePointer(touch.clientX, touch.clientY)
    }
    const handlePointerLeave = () => {
      target.x = offscreenPosition
      target.y = offscreenPosition
      scheduleDraw()
    }
    const handleResize = () => {
      buildGrid()
      scheduleDraw()
    }

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) {
        scheduleDraw()
      } else if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame)
        animationFrame = null
      }
    })
    const resizeObserver = section ? new ResizeObserver(handleResize) : null

    buildGrid()
    if (!reducedMotion) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true })
      window.addEventListener('touchstart', handleTouch, { passive: true })
      window.addEventListener('touchmove', handleTouch, { passive: true })
      window.addEventListener('mouseleave', handlePointerLeave)
    }
    window.addEventListener('resize', handleResize)
    intersectionObserver.observe(canvas)
    if (section) resizeObserver?.observe(section)
    scheduleDraw()

    return () => {
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('touchstart', handleTouch)
      window.removeEventListener('touchmove', handleTouch)
      window.removeEventListener('mouseleave', handlePointerLeave)
      window.removeEventListener('resize', handleResize)
      intersectionObserver.disconnect()
      resizeObserver?.disconnect()
    }
  }, [mounted, reducedMotion, resolvedTheme, scope])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      tabIndex={-1}
      className={scope === 'viewport'
        ? 'pointer-events-none fixed inset-0 z-0'
        : 'pointer-events-none absolute inset-0 z-0 h-full w-full'}
    />
  )
}

/**
 * Easings de firma tokenizados (source of truth para Framer Motion, RFC-06→16).
 * Equivalen a los tokens CSS `--ease-signature` / `--ease-wipe` de globals.css.
 * Framer Motion necesita arrays numéricos, no CSS vars.
 */
const EASE_SIGNATURE = [0.22, 1, 0.36, 1] as const
export const EASE_WIPE = [0.7, 0, 0.2, 1] as const

/**
 * Detecta si el usuario prefiere movimiento reducido.
 * Resuelve `false` en SSR (no hay `window`). Centralizado acá para que
 * los hooks (useScramble/useGlitch) lo reutilicen sin duplicar la lógica.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Helper para contadores numéricos. Consumo futuro con useMotionValue + animate.
 * Si el usuario prefiere movimiento reducido, la duración se fuerza a 0 (salta al valor final).
 */
export function countUp(
  target: number,
  duration = 0.75,
): {
  from: number
  to: number
  transition: { duration: number; ease: readonly [number, number, number, number] }
} {
  return {
    from: 0,
    to: target,
    transition: {
      duration: prefersReducedMotion() ? 0 : duration,
      ease: [...EASE_SIGNATURE],
    },
  }
}

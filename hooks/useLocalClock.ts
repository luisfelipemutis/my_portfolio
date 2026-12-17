'use client'

import { useEffect, useMemo, useState } from 'react'

/** Zona horaria predeterminada: Colombia. */
const DEFAULT_TIME_ZONE = 'America/Bogota'
/** Placeholder hydration-safe: se muestra en SSR y hasta el primer tick. */
const TIME_PLACEHOLDER = '--:--:--'

/**
 * Reloj en vivo (HH:MM:SS) en la zona horaria indicada, formateado según
 * `locale`. Por defecto usa Colombia. Devuelve `--:--:--` en SSR y en el
 * primer render para evitar mismatch; luego avanza cada segundo. Cleanup del
 * `setInterval` incluido. Mismo mecanismo que el reloj del Hero, extraído acá
 * para reusar sin duplicar (bajo acoplamiento).
 */
export function useLocalClock(locale: string, timeZone = DEFAULT_TIME_ZONE): string {
  const [time, setTime] = useState(TIME_PLACEHOLDER)

  // Memoizado por idioma y zona: reconstruir el formatter en cada tick es caro.
  const formatter = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }),
    [locale, timeZone],
  )

  useEffect(() => {
    const update = () => setTime(formatter.format(new Date()))
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [formatter])

  return time
}

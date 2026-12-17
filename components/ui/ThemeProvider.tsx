'use client'

import { useSyncExternalStore } from 'react'
import { ThemeProvider as NextThemeProvider } from 'next-themes'

const subscribe = () => () => {}
const getClientSnapshot = () => true
const getServerSnapshot = () => false

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const isClient = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot)

  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      // El script se ejecuta en la carga inicial; en navegaciones del cliente
      // es inerte porque next-themes aplica el tema mediante sus efectos.
      scriptProps={isClient ? { type: 'application/x-theme-initializer' } : undefined}
    >
      {children}
    </NextThemeProvider>
  )
}

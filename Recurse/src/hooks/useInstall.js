import { useEffect, useState } from 'react'

// Chrome fires this once, early, so it is caught at module load and kept for the button.
let saved = null
const listeners = new Set()
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    saved = event
    listeners.forEach((fn) => fn())
  })
  window.addEventListener('appinstalled', () => {
    saved = null
    listeners.forEach((fn) => fn())
  })
}

export function isInstalled() {
  if (typeof window === 'undefined') return false
  return Boolean(window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone)
}

/** { installed, canPrompt, install, ios }: what the install button can do on this device. */
export function useInstall() {
  const [, refresh] = useState(0)
  useEffect(() => {
    const fn = () => refresh((n) => n + 1)
    listeners.add(fn)
    return () => listeners.delete(fn)
  }, [])
  const ios = typeof navigator !== 'undefined' && /iphone|ipad|ipod/i.test(navigator.userAgent)
  const phone = typeof window !== 'undefined' && Boolean(window.matchMedia?.('(pointer: coarse)').matches)
  const install = async () => {
    if (!saved) return false
    const event = saved
    saved = null
    event.prompt()
    const { outcome } = await event.userChoice
    refresh((n) => n + 1)
    return outcome === 'accepted'
  }
  return { installed: isInstalled(), canPrompt: Boolean(saved), install, ios, phone }
}

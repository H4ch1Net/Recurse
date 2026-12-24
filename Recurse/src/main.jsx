import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import '@fontsource-variable/instrument-sans/standard.css'
import '@fontsource-variable/big-shoulders/wght.css'
import '@fontsource-variable/jetbrains-mono/wght.css'
import './styles/app.css'
import './styles/pages.css'
import './styles/activities.css'
import './styles/themes.css'
import './styles/features.css'
import './styles/interview.css'
import './styles/mission.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// A screen whose files were replaced by a newer release: load the new release, once.
window.addEventListener('vite:preloadError', (event) => {
  if (sessionStorage.getItem('recurse_reloaded')) return
  event.preventDefault()
  sessionStorage.setItem('recurse_reloaded', '1')
  window.location.reload()
})

// Offline support in production builds only, so development never serves stale files.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  const updating = Boolean(navigator.serviceWorker.controller)
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {})
  })
  // After an update, switch to the new version the next time the app is in the background,
  // unless that would interrupt a session.
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!updating) return
    document.addEventListener('visibilitychange', () => {
      const busy = /^\/(study|quiz\/run|drills\/run|practice\/)/.test(window.location.pathname)
      if (document.visibilityState === 'hidden' && !busy) window.location.reload()
    })
  })
}

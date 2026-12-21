import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import './pieces.css'
import { i18nReady } from './i18n'
import { App } from './App'
import { Capacitor } from '@capacitor/core'
import { registerSW } from 'virtual:pwa-register'
import { useUpdate } from './ui/UpdateBanner'
import { reloadOnce } from './ui/ErrorBoundary'
import { applyInitialDocumentSettings } from './settings'
import { restoreProgressMirror } from './sync/restore'

// before waiting for the language chunk: App only applies the theme after its first render
applyInitialDocumentSettings()

// ask the browser to keep our storage: an evicted IndexedDB is lost progress
void navigator.storage?.persist?.().catch(() => {})

// a lazy screen whose chunk vanished with a new deploy: reload once onto the new version
window.addEventListener('vite:preloadError', (e) => {
  if (reloadOnce()) e.preventDefault()
})

if (Capacitor.isNativePlatform()) {
  // a service worker inside the WebView would serve stale assets after an update
  void navigator.serviceWorker?.getRegistrations().then((rs) => rs.forEach((r) => void r.unregister()))
} else if (import.meta.env.PROD) {
  // within the boot window the user cannot be mid-game, so a waiting update applies itself: a shell
  // stuck behind an untapped banner (or a poisoned cache) heals on the next cold start. After the
  // window the banner asks instead, because a reload would cut a game or a Rush short.
  const bootAt = Date.now()
  const BOOT_UPDATE_MS = 15_000
  // registered here rather than from a lazy chunk, so the worker is already there when the page finishes loading
  const update = registerSW({
    immediate: true,
    onNeedRefresh: () => {
      const apply = () => void update(true)
      if (Date.now() - bootAt < BOOT_UPDATE_MS) apply()
      else useUpdate.setState({ apply })
    },
    // an installed app can stay open for days: look for a new version when it comes back and every hour
    onRegisteredSW: (_url, reg) => {
      if (!reg) return
      const check = () => void reg.update().catch(() => {})
      document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && navigator.onLine && check())
      setInterval(() => navigator.onLine && check(), 60 * 60 * 1000)
    },
  })
}

void i18nReady.then(async () => {
  // resurrect any mirrored kv record IndexedDB lost (eviction, bad restore) before first paint
  await restoreProgressMirror()
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})

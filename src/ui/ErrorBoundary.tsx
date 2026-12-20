import { Component, type ErrorInfo, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

const RELOADED = 'oc-chunk-reload'
const NF_HEALED = 'oc-notfound-heal'
const RELOAD_EVERY_MS = 5 * 60 * 1000

/** Unregister every service worker and clear all caches; true when there was anything to drop. */
async function dropServiceWorkers(): Promise<boolean> {
  try {
    const regs = (await navigator.serviceWorker?.getRegistrations()) ?? []
    await Promise.all(regs.map((r) => r.unregister()))
    const keys = await caches.keys()
    await Promise.all(keys.map((k) => caches.delete(k)))
    return regs.length > 0 || keys.length > 0
  } catch {
    return false
  }
}

/**
 * After a deploy the old hashed chunks are gone, so a lazy screen fails to load. One reload picks up the
 * new version; the session flag stops a loop when the failure is something else (offline, a real bug).
 */
export function reloadOnce(): boolean {
  try {
    // offline the chunk is missing for good: show the error screen instead of reloading into it
    if (!navigator.onLine) return false
    // at most one reload every few minutes, so a chunk that keeps failing can't loop
    if (Date.now() - Number(sessionStorage.getItem(RELOADED) ?? 0) < RELOAD_EVERY_MS) return false
    sessionStorage.setItem(RELOADED, String(Date.now()))
  } catch {
    return false
  }
  // Drop the service worker and its caches before reloading: a plain reload can land back on the
  // stale shell that just failed to load the chunk, whose router then reports the new route as not found
  void dropServiceWorkers().then(() => location.reload())
  return true
}

/**
 * A route this shell does not know may mean the shell itself is stale: an old precached build serving a
 * link the current build created. Drop the service worker and reload onto the network build, once per
 * session; a genuinely unknown route then still shows Page not found instead of looping.
 */
export function reloadFreshOnce(): boolean {
  try {
    if (sessionStorage.getItem(NF_HEALED)) return false
    sessionStorage.setItem(NF_HEALED, '1')
  } catch {
    return false
  }
  void dropServiceWorkers().then((had) => {
    if (had) location.reload()
  })
  return true
}

const isChunkError = (e: unknown) =>
  e instanceof Error && /dynamically imported module|Importing a module script failed|Unable to preload|Loading chunk/i.test(e.message)

type Props = { children: ReactNode; resetKey: string }

/** Keeps a crash in one screen from blanking the whole app; navigating elsewhere (resetKey) clears it. */
export class ErrorBoundary extends Component<Props, { error: unknown; key: string }> {
  state = { error: null as unknown, key: this.props.resetKey }

  static getDerivedStateFromError(error: unknown) {
    return { error }
  }

  static getDerivedStateFromProps(props: Props, state: { key: string }) {
    return props.resetKey === state.key ? null : { error: null, key: props.resetKey }
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    if (isChunkError(error) && reloadOnce()) return
    console.error(error, info.componentStack)
  }

  render() {
    return this.state.error ? <ErrorScreen /> : this.props.children
  }
}

function ErrorScreen() {
  const { t } = useTranslation()
  return (
    <div role="alert" className="mx-auto grid max-w-md justify-items-center gap-3 px-6 py-16 text-center">
      <h1 tabIndex={-1} className="text-xl font-extrabold tracking-tight">
        {t('common.errorTitle')}
      </h1>
      <p className="text-base text-fg-2">{t('common.errorBody')}</p>
      <button className="btn btn-primary mt-2" onClick={() => location.reload()}>
        {t('common.reload')}
      </button>
    </div>
  )
}

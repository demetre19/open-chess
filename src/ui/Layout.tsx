import { Link, Outlet, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { DotsThreeOutline, SidebarSimple } from '@phosphor-icons/react'
import { Suspense, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react'
import { Logo } from './Logo'
import { AppIcon } from './AppIcon'
import { BoardScreenSkeleton, HubSkeleton, useDismiss } from './kit'
import { ErrorBoundary } from './ErrorBoundary'
import { AchievementHost } from '../features/achievements/AchievementHost'
import { lazy } from 'react'

const AskHost = lazy(() => import('../features/ask/Ask').then((m) => ({ default: m.AskHost })))
import { useRouteChange } from './useRouteChange'
import { NAV_ROUTES, navItemFor, skeletonFor, type NavItem } from './routes'

const railTop = NAV_ROUTES.filter((i) => i.rail === 'top')
const railBottom = NAV_ROUTES.filter((i) => i.rail === 'bottom')
const mobileMain = NAV_ROUTES.filter((i) => i.mobile === 'bar')
const mobileMore = NAV_ROUTES.filter((i) => i.mobile === 'more')

/** Switching the theme repaints everything at once: transitions are held for the frame it happens in. */
function useInstantThemeSwitch() {
  useEffect(() => {
    const root = document.documentElement
    let raf = 0
    const obs = new MutationObserver(() => {
      root.classList.add('theme-switching')
      cancelAnimationFrame(raf)
      // two frames: the new colours are painted before transitions come back
      raf = requestAnimationFrame(() => (raf = requestAnimationFrame(() => root.classList.remove('theme-switching'))))
    })
    obs.observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-contrast'] })
    return () => {
      obs.disconnect()
      cancelAnimationFrame(raf)
      root.classList.remove('theme-switching')
    }
  }, [])
}

export function Layout() {
  const { t } = useTranslation()
  const location = useLocation()
  const current = navItemFor(location.pathname)
  const main = useRef<HTMLElement>(null)
  useRouteChange(main)
  useInstantThemeSwitch()

  const more = useMoreSheet(location.pathname)
  const inMore = mobileMore.some((i) => i.to === current)

  // Desktop rail: resizable (drag its right edge, or focus it and use arrow keys) and hideable.
  // Width bounds keep the brand wordmark fully visible at the minimum.
  const RAIL_MIN = 216
  const RAIL_MAX = 360
  const clampRail = (w: number) => Math.min(RAIL_MAX, Math.max(RAIL_MIN, Math.round(w)))
  const [railW, setRailW] = useState(() => {
    const saved = Number(localStorage.getItem('oa-rail-width'))
    return saved >= RAIL_MIN && saved <= RAIL_MAX ? saved : 224
  })
  const [railHidden, setRailHidden] = useState(() => localStorage.getItem('oa-rail-hidden') === '1')
  const [railDragging, setRailDragging] = useState(false)
  const railDrag = useRef<{ x: number; w: number } | null>(null)
  const saveRail = (w: number, hidden: boolean) => {
    localStorage.setItem('oa-rail-width', String(w))
    localStorage.setItem('oa-rail-hidden', hidden ? '1' : '0')
  }
  const onRailDown = (e: PointerEvent<HTMLDivElement>) => {
    railDrag.current = { x: e.clientX, w: railW }
    setRailDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onRailMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!railDrag.current) return
    setRailW(clampRail(railDrag.current.w + e.clientX - railDrag.current.x))
  }
  const onRailUp = () => {
    railDrag.current = null
    setRailDragging(false)
    saveRail(railW, railHidden)
  }
  const onRailKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' && e.key !== 'Home' && e.key !== 'End') return
    e.preventDefault()
    const next = e.key === 'Home' ? RAIL_MIN : e.key === 'End' ? RAIL_MAX : clampRail(railW + (e.key === 'ArrowRight' ? 16 : -16))
    setRailW(next)
    saveRail(next, railHidden)
  }

  // the skip link moves focus to the page's heading (or to <main>) without touching the hash route
  const skipToMain = (e: MouseEvent) => {
    e.preventDefault()
    const box = main.current
    const h1 = box?.querySelector<HTMLElement>('h1')
    if (h1) {
      if (!h1.hasAttribute('tabindex')) h1.setAttribute('tabindex', '-1')
      h1.focus()
    } else box?.focus()
  }

  return (
    <div className="flex h-full pt-[var(--inset-top)]">
      <AchievementHost />
      <Suspense fallback={null}>
        <AskHost />
      </Suspense>
      <a
        href="#main"
        onClick={skipToMain}
        className="btn skip-link"
      >
        {t('nav.skip')}
      </a>

      {/* Desktop rail: resizable and hideable; the reopen tab appears at the left edge while hidden */}
      {!railHidden ? (
        <div className="relative hidden shrink-0 lg:block" style={{ width: railW }}>
          <nav className="flex h-full w-full flex-col overflow-y-auto bg-rail py-3" aria-label={t('nav.main')}>
            <Link to="/" className="mb-2 flex items-center gap-2 px-3 py-2">
              <Logo size={30} />
              <span className="whitespace-nowrap text-lg font-extrabold">Learn Chess Free</span>
            </Link>
            {railTop.map((i) => (
              <RailLink key={i.to} item={i} current={i.to === current} />
            ))}
            <div className="mt-auto pt-3">
              <button
                type="button"
                className="nav-bar-mark rail-item mx-2 flex h-10 w-[calc(100%-16px)] items-center gap-3 rounded-ui px-3 text-left text-ui font-semibold text-fg-2 hover:bg-raise/60 hover:text-fg"
                onClick={() => {
                  setRailHidden(true)
                  saveRail(railW, true)
                }}
                aria-label={t('nav.hideSidebar')}
              >
                <SidebarSimple size={22} />
                <span className="min-w-0 truncate">{t('nav.hideSidebar')}</span>
              </button>
              {railBottom.map((i) => (
                <RailLink key={i.to} item={i} current={i.to === current} />
              ))}
            </div>
          </nav>
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label={t('nav.resizeSidebar')}
            aria-valuemin={RAIL_MIN}
            aria-valuemax={RAIL_MAX}
            aria-valuenow={railW}
            tabIndex={0}
            onPointerDown={onRailDown}
            onPointerMove={onRailMove}
            onPointerUp={onRailUp}
            onPointerCancel={onRailUp}
            onKeyDown={onRailKey}
            className={`absolute inset-y-0 right-0 w-2 cursor-col-resize touch-none outline-none hover:bg-accent/40 focus-visible:bg-accent/60 ${railDragging ? 'bg-accent/60' : ''}`}
          />
        </div>
      ) : (
        <button
          type="button"
          className="fixed left-3 top-[calc(var(--inset-top)+12px)] z-(--z-nav) hidden h-10 w-10 items-center justify-center rounded-full bg-rail text-fg-2 shadow-lg lg:flex"
          onClick={() => {
            setRailHidden(false)
            saveRail(railW, false)
          }}
          aria-label={t('nav.showSidebar')}
          title={t('nav.showSidebar')}
        >
          <SidebarSimple size={20} />
        </button>
      )}

      <main ref={main} id="main" tabIndex={-1} className="app-main min-w-0 flex-1 overflow-y-auto">
        <ErrorBoundary resetKey={location.pathname}>
          <Suspense fallback={skeletonFor(location.pathname) === 'board' ? <BoardScreenSkeleton /> : <HubSkeleton />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>

      {/* Mobile bottom bar */}
      <nav
        className="mobile-nav fixed inset-x-0 bottom-0 z-(--z-nav) grid grid-cols-5 border-t border-line bg-rail pb-[var(--inset-bottom)] lg:hidden"
        aria-label={t('nav.main')}
      >
        {mobileMain.map((i) => {
          const active = i.to === current
          return (
            <Link
              key={i.to}
              to={i.to}
              aria-current={active ? 'page' : undefined}
              className={`nav-bar-mark bar-item flex h-14 min-w-0 flex-col items-center justify-center gap-1 px-1 text-xs ${
                active ? 'font-bold text-fg' : 'font-semibold text-fg-3'
              }`}
            >
              <AppIcon name={i.icon} size={22} weight={active ? 'fill' : 'bold'} />
              <span className="max-w-full truncate">{t(i.label)}</span>
            </Link>
          )
        })}
        <button
          onClick={more.open}
          // a page listed in the sheet marks More as the current item
          data-current={inMore || undefined}
          className={`nav-bar-mark bar-item flex h-14 min-w-0 flex-col items-center justify-center gap-1 px-1 text-xs ${
            more.isOpen || inMore ? 'font-bold text-fg' : 'font-semibold text-fg-3'
          }`}
          aria-haspopup="dialog"
          aria-expanded={more.isOpen}
          aria-controls="more-menu"
        >
          <DotsThreeOutline size={22} weight={more.isOpen || inMore ? 'fill' : 'bold'} aria-hidden />
          <span className="max-w-full truncate">{t('nav.more')}</span>
        </button>
      </nav>

      {/* More sheet (mobile): the native modal gives the focus trap, Esc and the backdrop */}
      <dialog
        ref={more.sheet}
        id="more-menu"
        aria-label={t('nav.more')}
        className="nav-sheet lg:hidden"
        onCancel={(e) => {
          e.preventDefault()
          more.close()
        }}
        onClose={more.closed}
        onPointerDown={(e) => more.pressBackdrop(e.target === e.currentTarget)}
        onClick={(e) => {
          if (e.target === e.currentTarget) more.close({ fromBackdrop: true })
        }}
      >
        <ul className="flex flex-col gap-1 p-2 pb-[calc(8px+var(--inset-bottom))]">
          {mobileMore.map((i) => {
            const active = i.to === current
            return (
              <li key={i.to}>
                <Link
                  to={i.to}
                  // close at once: focus goes back to More, then the new page moves it to its heading
                  onClick={() => more.close({ now: true })}
                  aria-current={active ? 'page' : undefined}
                  className={`nav-bar-mark rail-item flex min-h-12 items-center gap-4 rounded-ui px-4 text-base hover:bg-raise/60 ${
                    active ? 'bg-raise font-bold text-fg' : 'font-semibold text-fg-2'
                  }`}
                >
                  <AppIcon name={i.icon} size={22} weight={active ? 'fill' : 'bold'} />
                  {t(i.label)}
                </Link>
              </li>
            )
          })}
        </ul>
      </dialog>
    </div>
  )
}

/** Waits for the running transitions of `el` (bounded), so an exit can play before the element goes away. */
async function transitionsDone(el: HTMLElement) {
  const running = el.getAnimations({ subtree: true })
  if (!running.length) return
  await Promise.race([Promise.allSettled(running.map((a) => a.finished)), new Promise((r) => setTimeout(r, 400))])
}

/**
 * The More sheet: opened with showModal(), closed through one path so Esc, the backdrop, the Android back button
 * and navigation all agree. Opened from the keyboard it appears without motion.
 */
function useMoreSheet(pathname: string) {
  const sheet = useRef<HTMLDialogElement>(null)
  const [isOpen, setOpen] = useState(false)
  const pressedBackdrop = useRef(false)

  const close = async ({ now = false, fromBackdrop = false }: { now?: boolean; fromBackdrop?: boolean } = {}) => {
    const el = sheet.current
    if (!el?.open) return
    // a press that started inside the sheet (a scroll) and ended on the backdrop does not dismiss it
    if (fromBackdrop && !pressedBackdrop.current) return
    if (now || el.hasAttribute('data-instant')) return el.close()
    if (el.hasAttribute('data-closing')) return
    el.setAttribute('data-closing', '')
    // the attribute starts the exit transition; let it run, then leave the top layer
    await new Promise((r) => requestAnimationFrame(r))
    await transitionsDone(el)
    if (!el.hasAttribute('data-closing')) return
    el.removeAttribute('data-closing')
    el.close()
  }

  const open = (e: MouseEvent) => {
    const el = sheet.current
    if (!el) return
    if (el.open) return void close()
    // detail is 0 for a click made with Enter or Space
    el.toggleAttribute('data-instant', e.detail === 0)
    el.removeAttribute('data-closing')
    el.showModal()
    setOpen(true)
  }

  // the dialog's close event: native close, Esc and our own close all end here
  const closed = () => {
    sheet.current?.removeAttribute('data-closing')
    setOpen(false)
  }

  // Escape and the Android back button go through the app's overlay stack
  useDismiss(isOpen, () => void close())

  // browser back/forward change the page without going through the sheet's links
  useEffect(() => {
    sheet.current?.close()
  }, [pathname])

  // the sheet belongs to the phone layout: widening the window to the rail closes it
  useEffect(() => {
    const wide = matchMedia('(min-width: 1024px)')
    const onChange = () => wide.matches && sheet.current?.close()
    wide.addEventListener('change', onChange)
    return () => wide.removeEventListener('change', onChange)
  }, [])

  return {
    sheet,
    isOpen,
    open,
    close,
    closed,
    pressBackdrop: (onBackdrop: boolean) => (pressedBackdrop.current = onBackdrop),
  }
}

function RailLink({ item, current }: { item: NavItem; current: boolean }) {
  const { t } = useTranslation()
  return (
    <Link
      to={item.to}
      aria-current={current ? 'page' : undefined}
      className={`nav-bar-mark rail-item mx-2 flex h-10 items-center gap-3 rounded-ui px-3 text-ui ${
        current ? 'bg-raise font-bold text-fg' : 'font-semibold text-fg-2 hover:bg-raise/60 hover:text-fg'
      }`}
    >
      <AppIcon name={item.icon} size={22} weight={current ? 'fill' : 'bold'} />
      <span className="min-w-0 truncate">{t(item.label)}</span>
    </Link>
  )
}

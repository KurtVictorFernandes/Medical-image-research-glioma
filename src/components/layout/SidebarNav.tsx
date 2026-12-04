import type { RefObject } from 'react'
import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { Brain, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { NAVIGATION_GROUPS, NAVIGATION_ITEMS } from '../../config/navigation'

interface SidebarNavProps {
  readonly isDesktopCollapsed: boolean
  readonly onToggleDesktopCollapse: () => void
  readonly isMobileOpen: boolean
  readonly onCloseMobile: () => void
  readonly returnFocusRef: RefObject<HTMLButtonElement | null>
}

function SidebarContent({
  collapsed,
  onNavigate,
}: {
  readonly collapsed: boolean
  readonly onNavigate?: () => void
}) {
  return (
    <nav aria-label="Primary navigation" className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
      {NAVIGATION_GROUPS.map((group) => {
        const items = NAVIGATION_ITEMS.filter((item) => item.group === group.id)
        return (
          <div key={group.id}>
            {!collapsed ? (
              <p className="mb-2 px-3 text-[10px] font-semibold tracking-widest text-slate-400 uppercase">
                {group.label}
              </p>
            ) : (
              <div className="mx-auto mb-2.5 h-px w-8 bg-white/10" aria-hidden="true" />
            )}
            <ul className="space-y-1">
              {items.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.id}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      onClick={onNavigate}
                      title={collapsed ? item.label : undefined}
                      aria-label={item.label}
                      className={({ isActive }) =>
                        [
                          'group relative flex items-center rounded-lg text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400',
                          collapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5',
                          isActive
                            ? 'bg-white/12 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                            : 'text-slate-300 hover:bg-white/6 hover:text-white',
                        ].join(' ')
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && !collapsed ? (
                            <span
                              className="absolute top-1.5 bottom-1.5 left-0 w-0.5 rounded-r bg-blue-400"
                              aria-hidden="true"
                            />
                          ) : null}
                          <Icon
                            className={`h-4 w-4 shrink-0 transition-colors ${
                              isActive
                                ? 'text-blue-400'
                                : 'text-slate-400 group-hover:text-slate-200'
                            }`}
                            aria-hidden="true"
                          />
                          {!collapsed ? (
                            <span className="flex min-w-0 flex-1 items-center justify-between gap-2 truncate">
                              <span className="truncate">{item.label}</span>
                              {item.milestoneStatus === 'functional-overview' ? (
                                <span
                                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                    isActive ? 'bg-blue-400' : 'bg-emerald-400/80'
                                  }`}
                                  aria-hidden="true"
                                />
                              ) : null}
                            </span>
                          ) : null}
                        </>
                      )}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </nav>
  )
}

export function SidebarNav({
  isDesktopCollapsed,
  onToggleDesktopCollapse,
  isMobileOpen,
  onCloseMobile,
  returnFocusRef,
}: SidebarNavProps) {
  const drawerRef = useRef<HTMLElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const wasMobileOpenRef = useRef(false)

  useEffect(() => {
    if (isMobileOpen) {
      wasMobileOpenRef.current = true
      closeButtonRef.current?.focus()
    } else if (wasMobileOpenRef.current) {
      wasMobileOpenRef.current = false
      returnFocusRef.current?.focus()
    }
  }, [isMobileOpen, returnFocusRef])

  useEffect(() => {
    if (!isMobileOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseMobile()
        return
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        )
        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const active = document.activeElement

        if (event.shiftKey) {
          if (active === first || !drawerRef.current.contains(active)) {
            event.preventDefault()
            last.focus()
          }
        } else if (active === last || !drawerRef.current.contains(active)) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMobileOpen, onCloseMobile])

  return (
    <>
      {/* Desktop collapsible sidebar */}
      <aside
        aria-label="Desktop workspace navigation"
        className={`hidden shrink-0 flex-col border-r border-navy-800/80 bg-navy-950 text-slate-200 transition-[width] duration-200 lg:flex ${
          isDesktopCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div
          className={`flex h-16 items-center border-b border-white/10 px-3 ${
            isDesktopCollapsed ? 'justify-center' : 'px-4'
          }`}
        >
          <NavLink
            to="/"
            className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            aria-label="Glioma Research Platform Home"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-clinical-600/20 text-blue-400 ring-1 ring-blue-400/30">
              <Brain className="h-5 w-5" aria-hidden="true" />
            </span>
            {!isDesktopCollapsed ? (
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold tracking-tight text-white">
                  Glioma Research
                </p>
                <p className="truncate text-[11px] font-medium text-slate-400">
                  MRI &amp; PET Platform
                </p>
              </div>
            ) : null}
          </NavLink>
        </div>

        <SidebarContent collapsed={isDesktopCollapsed} />

        <div className="space-y-2.5 border-t border-white/10 p-3">
          {/* Single persistent toggle button so keyboard focus is preserved across collapse/expand */}
          <button
            type="button"
            onClick={onToggleDesktopCollapse}
            aria-label={
              isDesktopCollapsed ? 'Expand navigation sidebar' : 'Collapse navigation sidebar'
            }
            aria-expanded={!isDesktopCollapsed}
            title={
              isDesktopCollapsed ? 'Expand navigation sidebar' : 'Collapse navigation sidebar'
            }
            className={`flex h-9 items-center rounded-lg border border-white/10 bg-white/5 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
              isDesktopCollapsed ? 'mx-auto w-9 justify-center' : 'w-full justify-between px-3'
            }`}
          >
            {isDesktopCollapsed ? (
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            ) : (
              <>
                <span>Collapse Sidebar</span>
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>

          {!isDesktopCollapsed ? (
            <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5">
              <p className="text-[11px] font-semibold text-slate-200">Milestone 1 Foundation</p>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                Frontend shell &amp; fictional de-identified mock domain.
              </p>
            </div>
          ) : null}
        </div>
      </aside>

      {/* Mobile / tablet overlay navigation drawer */}
      {isMobileOpen ? (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
        >
          <div
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside
            ref={drawerRef}
            className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-navy-800 bg-navy-950 text-slate-200 shadow-2xl"
          >
            <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-clinical-600/20 text-blue-400 ring-1 ring-blue-400/30">
                  <Brain className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">Glioma Research</p>
                  <p className="truncate text-[11px] text-slate-400">MRI &amp; PET Platform</p>
                </div>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <SidebarContent collapsed={false} onNavigate={onCloseMobile} />
            <div className="border-t border-white/10 p-3">
              <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5">
                <p className="text-[11px] font-semibold text-slate-200">Milestone 1 Foundation</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Non-diagnostic research prototype shell.
                </p>
              </div>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  )
}

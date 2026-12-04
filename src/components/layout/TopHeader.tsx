import type { RefObject } from 'react'
import { FlaskConical, Menu } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { getNavigationItemForPath } from '../../config/navigation'

interface TopHeaderProps {
  readonly onOpenMobileMenu: () => void
  readonly menuButtonRef: RefObject<HTMLButtonElement | null>
}

export function TopHeader({ onOpenMobileMenu, menuButtonRef }: TopHeaderProps) {
  const { pathname } = useLocation()
  const activeItem = getNavigationItemForPath(pathname)

  const title = activeItem?.headerTitle ?? 'Page Not Found'
  const subtitle =
    activeItem?.subtitle ?? 'The requested route is not defined in this workspace.'

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            aria-expanded={false}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-navy-900 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-600 lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="truncate text-sm font-semibold tracking-tight text-navy-900 sm:text-base">
                {title}
              </p>
            </div>
            <p className="hidden truncate text-xs text-slate-500 sm:block">{subtitle}</p>
          </div>
        </div>

        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
            <FlaskConical className="h-3.5 w-3.5 text-clinical-600" aria-hidden="true" />
            <span>De-identified Research Demo</span>
          </span>
        </div>
      </div>
    </header>
  )
}

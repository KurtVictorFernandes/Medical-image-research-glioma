import type { RefObject } from 'react'
import { Menu } from 'lucide-react'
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
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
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
            <p className="truncate text-sm font-semibold text-navy-900 sm:text-base">{title}</p>
            <p className="hidden truncate text-xs text-slate-500 sm:block">{subtitle}</p>
          </div>
        </div>

      </div>
    </header>
  )
}

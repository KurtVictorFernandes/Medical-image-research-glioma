import { useRef, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { DisclaimerBanner } from './DisclaimerBanner'
import { SidebarNav } from './SidebarNav'
import { TopHeader } from './TopHeader'

export function AppShell() {
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  return (
    <div className="flex min-h-screen bg-[#f4f7fb] text-slate-900">
      <SidebarNav
        isDesktopCollapsed={isDesktopCollapsed}
        onToggleDesktopCollapse={() => setIsDesktopCollapsed((prev) => !prev)}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
        returnFocusRef={menuButtonRef}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopHeader
          onOpenMobileMenu={() => setIsMobileOpen(true)}
          menuButtonRef={menuButtonRef}
        />
        <DisclaimerBanner />
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

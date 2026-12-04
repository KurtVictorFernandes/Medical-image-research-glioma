import type { ReactNode } from 'react'

interface PageContainerProps {
  readonly children: ReactNode
  readonly className?: string
}

export function PageContainer({ children, className = '' }: PageContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 lg:px-8 ${className}`.trim()}>
      {children}
    </div>
  )
}

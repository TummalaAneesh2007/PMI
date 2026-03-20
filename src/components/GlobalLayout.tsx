import React from 'react'
import { useScrollToTop } from '../hooks/useScrollToTop'

interface GlobalLayoutProps {
  children: React.ReactNode
}

function GlobalLayout({ children }: GlobalLayoutProps) {
  // Apply scroll-to-top behavior globally
  useScrollToTop()

  return <>{children}</>
}

export default GlobalLayout

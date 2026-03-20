import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export const useScrollToTop = () => {
  const location = useLocation()

  useEffect(() => {
    // Small delay to ensure DOM is ready and to avoid conflicts with other scroll behaviors
    const scrollToTopWithDelay = () => {
      // Check if there's an open modal or dropdown that shouldn't be affected
      const hasOpenModal = document.querySelector('[data-modal-open="true"]')
      const hasOpenDropdown = document.querySelector('[data-dropdown-open="true"]')
      
      // Only scroll to top if there's no open modal or dropdown
      if (!hasOpenModal && !hasOpenDropdown) {
        // Use requestAnimationFrame for smoother transition and better performance
        requestAnimationFrame(() => {
          // Smooth scroll to top when route changes
          window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
          })
        })
      }
    }

    // Immediate scroll for faster perceived performance
    scrollToTopWithDelay()
    
    // Fallback scroll after a short delay to ensure it works in all scenarios
    const fallbackTimeout = setTimeout(() => {
      if (window.scrollY > 0) {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'smooth'
        })
      }
    }, 100)

    return () => clearTimeout(fallbackTimeout)
  }, [location.pathname])

  return null
}

// Export a utility function for manual scroll-to-top if needed
export const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: 'smooth'
  })
}

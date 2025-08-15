
import { useState, useEffect } from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState<boolean>(() => 
    typeof window !== 'undefined' ? window.innerWidth < MOBILE_BREAKPOINT : false
  )

  useEffect(() => {
    if (typeof window === 'undefined') return

    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    
    const handleResize = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }

    // Use both matchMedia and resize for better compatibility
    mql.addEventListener("change", handleResize)
    window.addEventListener('resize', handleResize)
    
    return () => {
      mql.removeEventListener("change", handleResize)
      window.addEventListener('resize', handleResize)
    }
  }, [])

  return isMobile
}

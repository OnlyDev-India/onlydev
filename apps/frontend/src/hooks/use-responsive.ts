import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useResponsive(breakpoint?: number) {
  const [isResponsive, setIsResponsive] = React.useState<boolean | undefined>(undefined)
  breakpoint = breakpoint || MOBILE_BREAKPOINT

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${breakpoint - 1}px)`)
    const onChange = () => {
      setIsResponsive(window.innerWidth < breakpoint)
    }
    mql.addEventListener("change", onChange)
    setIsResponsive(window.innerWidth < breakpoint)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isResponsive
}

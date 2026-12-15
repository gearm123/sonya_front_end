import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { getLocaleFromPathname } from '../i18n/locale'
import { matchRouteId } from '../routes'

/** Scrolls to the top (or to the #hash target) when the route changes; leaves back/forward to the browser. */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const navType = useNavigationType()
  const prev = useRef(pathname)

  useEffect(() => {
    const before = prev.current
    prev.current = pathname
    if (navType === 'POP') return
    // A language switch (same page, other language prefix) keeps the scroll position.
    if (before !== pathname) {
      const idBefore = matchRouteId(before, getLocaleFromPathname(before))
      const idNow = matchRouteId(pathname, getLocaleFromPathname(pathname))
      if (idBefore && idBefore === idNow) return
    }
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView({ behavior: 'instant', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash, navType])

  return null
}

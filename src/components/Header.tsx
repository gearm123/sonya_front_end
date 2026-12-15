import { useEffect, useRef, useState } from 'react'
import { Phone } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { siteInfo } from '../content/siteInfo'
import { pathFor } from '../routes'
import LanguageSwitcher from './LanguageSwitcher'
import { telHref } from './links'

const fb = 'cursor-pointer transition duration-150 ease-out active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold'
const linkBase = `rounded px-2 py-2 hover:bg-navy/10 hover:text-gold-dark active:bg-navy/20 ${fb}`

export default function Header() {
  const { t, locale } = useLanguage()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [submenuOpen, setSubmenuOpen] = useState(false)
  const dropdownRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on navigation.
  useEffect(() => {
    setMenuOpen(false)
    setSubmenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen && !submenuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setSubmenuOpen(false)
      }
    }
    const onClick = (e: MouseEvent) => {
      if (submenuOpen && !dropdownRef.current?.contains(e.target as Node)) setSubmenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [menuOpen, submenuOpen])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const norm = (p: string) => p.replace(/\/+$/, '') || '/'
  const isActive = (id: Parameters<typeof pathFor>[0]) => norm(pathname) === norm(pathFor(id, locale))
  const aria = (id: Parameters<typeof pathFor>[0]) => (isActive(id) ? ('page' as const) : undefined)
  const linkCls = (id: Parameters<typeof pathFor>[0]) =>
    `${linkBase} ${isActive(id) ? 'bg-navy/5 font-bold text-gold-dark underline decoration-2 underline-offset-8' : 'text-navy'}`
  const drawerCls = (id: Parameters<typeof pathFor>[0], extra = 'text-navy') =>
    `block rounded px-2 py-3 hover:bg-navy/10 active:bg-navy/20 ${fb} ${isActive(id) ? 'bg-navy/5 font-bold text-gold-dark' : extra}`

  const bookBtn = (
    <Link
      to={pathFor('book-meeting', locale)}
      className={`rounded-full bg-gold px-5 py-2 text-center font-medium text-navy hover:bg-[#a98040] hover:shadow-md active:bg-[#8f6d30] ${fb}`}
    >
      {t.nav.bookMeeting}
    </Link>
  )

  return (
    <header
      className={`sticky top-0 ${menuOpen ? 'z-[60]' : 'z-40'} bg-white transition-shadow ${scrolled ? 'shadow-md' : ''}`}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <Link to={pathFor('home', locale)} className="me-auto text-base font-bold leading-tight text-navy sm:text-lg lg:me-0">
          {siteInfo.name[locale]}
        </Link>

        <nav aria-label={t.nav.mainAria} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            <li><Link className={linkCls('home')} aria-current={aria('home')} to={pathFor('home', locale)}>{t.nav.home}</Link></li>
            <li ref={dropdownRef} className="relative flex items-center">
              <Link className={linkCls('about')} aria-current={aria('about')} to={pathFor('about', locale)}>{t.nav.about}</Link>
              <button
                type="button"
                aria-label={t.nav.toggleSubmenu}
                aria-expanded={submenuOpen}
                onClick={() => setSubmenuOpen((o) => !o)}
                className={`-ms-1 rounded p-1 text-navy hover:bg-navy/10 hover:text-gold-dark active:bg-navy/20 ${fb}`}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </button>
              {submenuOpen && (
                <ul className="absolute start-0 top-full min-w-44 rounded-md bg-white py-2 shadow-lg ring-1 ring-black/5">
                  <li>
                    <Link className={`block px-4 py-2 hover:bg-navy/10 hover:text-gold-dark active:bg-navy/20 ${fb} ${isActive('certificates') ? 'bg-navy/5 font-bold text-gold-dark' : 'text-navy'}`} aria-current={aria('certificates')} to={pathFor('certificates', locale)}>
                      {t.nav.certificates}
                    </Link>
                  </li>
                </ul>
              )}
            </li>
            <li><Link className={linkCls('services')} aria-current={aria('services')} to={pathFor('services', locale)}>{t.nav.services}</Link></li>
            <li><Link className={linkCls('guides')} aria-current={aria('guides')} to={pathFor('guides', locale)}>{t.nav.guides}</Link></li>
            <li><Link className={linkCls('faq')} aria-current={aria('faq')} to={pathFor('faq', locale)}>{t.nav.faq}</Link></li>
            <li><Link className={linkCls('contact')} aria-current={aria('contact')} to={pathFor('contact', locale)}>{t.nav.contact}</Link></li>
          </ul>
        </nav>

        <div className="ms-auto hidden items-center gap-4 lg:flex">
          <a href={telHref(siteInfo.phones.mobile)} dir="ltr" className={`rounded px-2 py-1 font-medium text-navy hover:bg-navy/10 hover:text-gold-dark active:bg-navy/20 ${fb}`}>
            {siteInfo.phones.mobile}
          </a>
          <LanguageSwitcher />
          {bookBtn}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            aria-label={t.nav.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMenuOpen(true)}
            className={`inline-flex size-11 items-center justify-center rounded text-navy hover:bg-navy/10 active:bg-navy/20 ${fb}`}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-drawer" role="dialog" aria-modal="true" aria-label={t.nav.mainAria}
          className="fixed inset-0 z-50 flex h-dvh flex-col overflow-y-auto overscroll-contain bg-white p-6 lg:hidden">
          <div className="mb-6 flex items-center justify-between">
            <span className="font-bold text-navy">{siteInfo.name[locale]}</span>
            <button type="button" aria-label={t.nav.closeMenu} onClick={() => setMenuOpen(false)} className={`inline-flex size-11 items-center justify-center rounded text-navy hover:bg-navy/10 active:bg-navy/20 ${fb}`}>
              <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <nav aria-label={t.nav.mainAria}>
            <ul className="flex flex-col text-lg">
              <li><Link className={drawerCls('home')} aria-current={aria('home')} to={pathFor('home', locale)}>{t.nav.home}</Link></li>
              <li><Link className={drawerCls('about')} aria-current={aria('about')} to={pathFor('about', locale)}>{t.nav.about}</Link></li>
              <li className="ms-3 border-s-2 border-navy/15 ps-3"><Link className={`${drawerCls('certificates', 'text-navy/80')} text-start`} aria-current={aria('certificates')} to={pathFor('certificates', locale)}>{t.nav.certificates}</Link></li>
              <li><Link className={drawerCls('services')} aria-current={aria('services')} to={pathFor('services', locale)}>{t.nav.services}</Link></li>
              <li><Link className={drawerCls('guides')} aria-current={aria('guides')} to={pathFor('guides', locale)}>{t.nav.guides}</Link></li>
              <li><Link className={drawerCls('faq')} aria-current={aria('faq')} to={pathFor('faq', locale)}>{t.nav.faq}</Link></li>
              <li><Link className={drawerCls('contact')} aria-current={aria('contact')} to={pathFor('contact', locale)}>{t.nav.contact}</Link></li>
            </ul>
          </nav>
          <div className="mt-6 flex flex-col gap-4">
            <div className="flex justify-start">
              <a href={telHref(siteInfo.phones.mobile)} className={`inline-flex items-center gap-2 rounded px-2 py-2 text-lg font-medium text-navy hover:bg-navy/10 active:bg-navy/20 ${fb}`}>
                <Phone size={20} aria-hidden="true" />
                <span dir="ltr">{siteInfo.phones.mobile}</span>
              </a>
            </div>
            {bookBtn}
          </div>
        </div>
      )}
    </header>
  )
}

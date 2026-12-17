import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Globe, Phone } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { siteInfo } from '../content/siteInfo'
import { LOCALE_OPTIONS } from '../i18n/locales'
import { pathFor } from '../routes'
import Logo from './Logo'
import { telHref } from './links'

const fb = 'cursor-pointer transition duration-150 ease-out active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold'

const LOGO = {
  he: { name: 'סוניה בלקינד אטיאס', sub: 'רואת חשבון · אור עקיבא' },
  en: { name: 'Sonia Balkind Atias', sub: 'CPA · Or Akiva' },
  ru: { name: 'Соня Балкинд Атиас', sub: 'CPA · Ор-Акива' },
} as const
const LANG_NAMES = { he: 'עברית', en: 'English', ru: 'Русский' } as const

const navLinkBase = `relative whitespace-nowrap rounded-sm px-0.5 py-2 text-[15px] font-medium after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-gold after:opacity-0 after:transition-opacity after:duration-150 hover:text-navy hover:after:opacity-100 motion-reduce:after:transition-none ${fb}`

/** Compact language dropdown: globe + current code; Escape / outside click closes. */
function LangMenu() {
  const { locale, setLocale, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btnRef.current?.focus()
      }
    }
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
    }
  }, [open])

  return (
    <div ref={ref} className="relative" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false) }}>
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={t.lang.groupAria}
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-1.5 text-sm font-medium text-navy sm:px-2.5 hover:bg-navy/10 active:bg-navy/20 ${fb}`}
      >
        <Globe size={16} aria-hidden="true" className="max-sm:hidden" />
        <span dir="ltr" className="inline-block w-6 text-center">{LOCALE_OPTIONS.find((o) => o.code === locale)?.label}</span>
        <ChevronDown size={14} aria-hidden="true" className={`transition-transform duration-150 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul className="absolute end-0 top-full z-50 mt-1 min-w-36 rounded-md bg-white py-1 shadow-lg ring-1 ring-black/5">
          {LOCALE_OPTIONS.map((o) => (
            <li key={o.code}>
              <button
                type="button"
                lang={o.code}
                aria-current={locale === o.code ? 'true' : undefined}
                aria-label={`${LANG_NAMES[o.code]} – ${t.lang[o.ariaKey]}`}
                onClick={() => { setLocale(o.code); setOpen(false) }}
                className={`flex min-h-11 w-full items-center justify-between gap-3 whitespace-nowrap px-4 text-start text-sm hover:bg-navy/10 active:bg-navy/20 ${fb} ${locale === o.code ? 'font-bold text-navy' : 'text-navy/90'}`}
              >
                {LANG_NAMES[o.code]}
                <span dir="ltr" className="text-xs text-navy/60">{o.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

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
    `${navLinkBase} ${isActive(id) ? 'text-navy after:opacity-100' : 'text-navy/85'}`
  const drawerCls = (id: Parameters<typeof pathFor>[0], extra = 'text-navy') =>
    `block rounded px-2 py-3 hover:bg-navy/10 active:bg-navy/20 ${fb} ${isActive(id) ? 'bg-navy/5 font-bold text-gold-dark' : extra}`

  const headerBook = (
    <Link
      to={pathFor('book-meeting', locale)}
      className={`hidden whitespace-nowrap rounded-full bg-gold px-4 py-2 text-center text-sm font-medium text-navy hover:bg-[#b4862a] hover:shadow-md active:bg-[#9d7524] md:inline-block ${fb}`}
    >
      {t.nav.bookMeeting}
    </Link>
  )

  const bookBtn = (
    <Link
      to={pathFor('book-meeting', locale)}
      className={`rounded-full bg-gold px-5 py-2 text-center font-medium text-navy hover:bg-[#b4862a] hover:shadow-md active:bg-[#9d7524] ${fb}`}
    >
      {t.nav.bookMeeting}
    </Link>
  )

  return (
    <header
      className={`sticky top-0 ${menuOpen ? 'z-[60]' : 'z-40'} border-b border-gray-200 bg-white transition-shadow ${scrolled ? 'shadow-sm' : ''}`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center gap-0 px-2 sm:gap-3 sm:px-4 xl:gap-4 xl:px-5">
        <Link to={pathFor('home', locale)} className={`me-auto flex min-h-11 min-w-0 items-center gap-1 whitespace-nowrap rounded-sm leading-tight sm:gap-2.5 xl:me-0 ${fb}`}>
          <Logo variant="mark" className="h-10 w-auto min-[400px]:h-11 sm:h-[52px]" />
          <span className="flex min-w-0 flex-col">
          <span className="truncate text-[11px] min-[380px]:text-[12px] font-bold text-navy sm:text-[17px]">{LOGO[locale].name}</span>
          <span className="truncate text-[10px] text-navy/60 sm:text-xs">{LOGO[locale].sub}</span>
          </span>
        </Link>

        <nav aria-label={t.nav.mainAria} className="hidden xl:mx-auto xl:block">
          <ul className="flex items-center gap-3 min-[1500px]:gap-6">
            <li><Link className={linkCls('home')} aria-current={aria('home')} to={pathFor('home', locale)}>{t.nav.home}</Link></li>
            <li ref={dropdownRef} className="relative flex items-center">
              <Link className={linkCls('about')} aria-current={aria('about')} to={pathFor('about', locale)}>{t.nav.about}</Link>
              <button
                type="button"
                aria-label={t.nav.toggleSubmenu}
                aria-expanded={submenuOpen}
                onClick={() => setSubmenuOpen((o) => !o)}
                className={`-ms-0.5 rounded p-1 text-navy/70 hover:text-navy ${fb}`}
              >
                <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true">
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

        <div className="flex items-center gap-3 xl:gap-2 min-[1500px]:gap-4">
          <a href={telHref(siteInfo.phones.mobile)} dir="ltr" aria-label={siteInfo.phones.mobile} title={siteInfo.phones.mobile} className={`hidden items-center justify-center gap-1.5 whitespace-nowrap rounded text-sm font-medium text-navy hover:text-gold-dark xl:inline-flex xl:max-[1500px]:size-10 min-[1500px]:px-1 min-[1500px]:py-1 ${fb}`}>
            <Phone size={15} aria-hidden="true" />
            <span className="max-[1500px]:hidden">{siteInfo.phones.mobile}</span>
          </a>
          <LangMenu />
          {headerBook}
        </div>

        <div className="flex items-center xl:hidden">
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
          className="fixed inset-0 z-50 flex h-dvh flex-col overflow-y-auto overscroll-contain bg-white p-6 xl:hidden">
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
              <li><Link className={drawerCls('certificates')} aria-current={aria('certificates')} to={pathFor('certificates', locale)}>{t.nav.certificates}</Link></li>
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

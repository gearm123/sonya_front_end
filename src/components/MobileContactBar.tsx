import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { siteInfo } from '../content/siteInfo'
import { pathFor } from '../routes'
import WhatsAppIcon from './WhatsAppIcon'
import { telHref, whatsappHref } from './links'

const btn = 'flex min-h-16 flex-col items-center justify-center gap-0.5 px-1 py-1 text-[11px] min-[380px]:text-xs leading-[1.15] font-medium text-center [overflow-wrap:anywhere]'

export default function MobileContactBar() {
  const { t, locale } = useLanguage()
  return (
    <nav
      aria-label={t.contactBar.aria}
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[repeat(3,minmax(0,1fr))] bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_8px_rgba(0,0,0,0.12)] md:hidden"
    >
      <a href={telHref(siteInfo.phones.mobile)} className={`${btn} text-navy`}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
        </svg>
        {t.contactBar.call}
      </a>
      <a
        href={whatsappHref(t.whatsapp.message)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btn} bg-[#0e7466] text-white`}
      >
        <WhatsAppIcon size={22} />
        {t.contactBar.whatsapp}
      </a>
      <Link to={pathFor('book-meeting', locale)} className={`${btn} bg-gold text-navy`}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" />
        </svg>
        {t.contactBar.book}
      </Link>
    </nav>
  )
}

import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { siteInfo } from '../content/siteInfo'
import { AREAS } from '../content/areas'
import { FOOTER_ROUTE_IDS, pathFor } from '../routes'
import { googleMapsHref, telHref, wazeHref } from './links'

const navKey = (id: string) =>
  (id === 'book-meeting' ? 'bookMeeting' : id) as 'home' | 'about' | 'certificates' | 'services' | 'guides' | 'faq' | 'contact' | 'bookMeeting'

const a = 'max-lg:inline-flex max-lg:min-h-11 max-lg:min-w-11 max-lg:items-center rounded-sm underline-offset-2 transition-colors duration-150 hover:text-gold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold'

export default function Footer() {
  const { t, locale, format } = useLanguage()
  const { openingHours: h } = siteInfo

  return (
    <footer className="bg-navy text-offwhite">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-5 px-4 py-6 text-sm leading-snug lg:grid-cols-[1.1fr_1.3fr_1.3fr_1fr] lg:py-7">
        <div className="col-span-2 lg:col-span-1">
          <p className="mb-1 text-lg font-bold">{siteInfo.name[locale]}</p>
          <p className="text-offwhite/80">{t.footer.description}</p>
          <p className="mt-2 text-offwhite/80">{t.footer.languages}</p>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <h2 className="mb-1 font-bold text-gold">{t.footer.contactTitle}</h2>
          <ul className="space-y-0.5">
            <li>{t.footer.mobile}: <a dir="ltr" className={a} href={telHref(siteInfo.phones.mobile)}>{siteInfo.phones.mobile}</a></li>
            <li>{t.footer.office}: <a dir="ltr" className={a} href={telHref(siteInfo.phones.office)}>{siteInfo.phones.office}</a></li>
            <li>{t.footer.fax}: <span dir="ltr">{siteInfo.phones.fax}</span></li>
            <li>{t.footer.email}: <a className={a} href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a></li>
            <li>{siteInfo.address[locale]}</li>
            <li className="flex gap-4">
              <a className={a} href={googleMapsHref()} target="_blank" rel="noopener noreferrer">{t.footer.googleMaps}</a>
              <a className={a} href={wazeHref()} target="_blank" rel="noopener noreferrer">{t.footer.waze}</a>
            </li>
            <li><span className="font-medium text-gold">{t.footer.hoursTitle}:</span> {format(t.footer.hoursValue, { from: h.from, to: h.to })}</li>
          </ul>
        </div>

        <nav aria-label={t.nav.footerAria} className="lg:col-span-1">
          <h2 className="mb-1 font-bold text-gold">{t.footer.linksTitle}</h2>
          <ul className="grid grid-cols-1 gap-x-4 gap-y-0.5 min-[420px]:grid-cols-2">
            {FOOTER_ROUTE_IDS.map((id) => (
              <li key={id}>
                <Link className={a} to={pathFor(id, locale)}>{t.nav[navKey(id)]}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.footer.areasTitle}>
          <h2 className="mb-1 font-bold text-gold">{t.footer.areasTitle}</h2>
          <ul className="grid grid-cols-1 gap-x-4 gap-y-0.5 min-[420px]:grid-cols-2 lg:grid-cols-1">
            {AREAS.map((area) => (
              <li key={area.slug}>
                <Link className={a} to={pathFor(`area-${area.slug}`, locale)}>{area.name[locale]}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2 text-xs text-offwhite/70">
          <span>{format(t.footer.rights, { year: new Date().getFullYear() })}</span>
          <div className="flex gap-4">
            <Link className={a} to={pathFor('accessibility', locale)}>{t.footer.accessibility}</Link>
            <Link className={a} to={pathFor('privacy', locale)}>{t.footer.privacy}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { siteInfo } from '../content/siteInfo'
import { AREAS } from '../content/areas'
import { FOOTER_ROUTE_IDS, pathFor } from '../routes'
import { googleMapsHref, telHref, wazeHref } from './links'

const navKey = (id: string) =>
  (id === 'book-meeting' ? 'bookMeeting' : id) as 'home' | 'about' | 'certificates' | 'services' | 'guides' | 'faq' | 'contact' | 'bookMeeting'

const a = 'hover:text-gold underline-offset-2 hover:underline'

export default function Footer() {
  const { t, locale, format } = useLanguage()
  const { openingHours: h } = siteInfo

  return (
    <footer className="bg-navy text-offwhite">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2 lg:grid-cols-5">
        <div>
          <p className="mb-2 text-lg font-bold">{siteInfo.name[locale]}</p>
          <p className="text-offwhite/80">{t.footer.description}</p>
          <p className="mt-3 text-offwhite/80">{t.footer.languages}</p>
        </div>

        <div>
          <h2 className="mb-2 font-bold text-gold">{t.footer.contactTitle}</h2>
          <ul className="space-y-1">
            <li>{t.footer.mobile}: <a dir="ltr" className={a} href={telHref(siteInfo.phones.mobile)}>{siteInfo.phones.mobile}</a></li>
            <li>{t.footer.office}: <a dir="ltr" className={a} href={telHref(siteInfo.phones.office)}>{siteInfo.phones.office}</a></li>
            <li>{t.footer.fax}: <span dir="ltr">{siteInfo.phones.fax}</span></li>
            <li>{t.footer.email}: <a className={a} href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a></li>
            <li className="pt-2">{siteInfo.address[locale]}</li>
            <li className="flex gap-4">
              <a className={a} href={googleMapsHref()} target="_blank" rel="noopener noreferrer">{t.footer.googleMaps}</a>
              <a className={a} href={wazeHref()} target="_blank" rel="noopener noreferrer">{t.footer.waze}</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-2 font-bold text-gold">{t.footer.hoursTitle}</h2>
          <p>{format(t.footer.hoursValue, { from: h.from, to: h.to })}</p>
        </div>

        <nav aria-label={t.nav.footerAria}>
          <h2 className="mb-2 font-bold text-gold">{t.footer.linksTitle}</h2>
          <ul className="space-y-1">
            {FOOTER_ROUTE_IDS.map((id) => (
              <li key={id}>
                <Link className={a} to={pathFor(id, locale)}>{t.nav[navKey(id)]}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.footer.areasTitle}>
          <h2 className="mb-2 font-bold text-gold">{t.footer.areasTitle}</h2>
          <ul className="space-y-1">
            {AREAS.map((area) => (
              <li key={area.slug}>
                <Link className={a} to={pathFor(`area-${area.slug}`, locale)}>{area.name[locale]}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-4 text-sm text-offwhite/70">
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

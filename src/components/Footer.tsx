import { ChevronDown, Mail, Phone } from 'lucide-react'
import { useEffect, useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { siteInfo } from '../content/siteInfo'
import { AREAS } from '../content/areas'
import { FOOTER_ROUTE_IDS, pathFor } from '../routes'
import Logo from './Logo'
import WhatsAppIcon from './WhatsAppIcon'
import { googleMapsHref, telHref, wazeHref, whatsappHref } from './links'

const navKey = (id: string) =>
  (id === 'book-meeting' ? 'bookMeeting' : id) as 'home' | 'about' | 'certificates' | 'services' | 'guides' | 'faq' | 'contact' | 'bookMeeting'

const a = 'max-lg:inline-flex max-lg:min-h-11 max-lg:min-w-11 max-lg:items-center rounded-sm underline-offset-2 transition-colors duration-150 hover:text-gold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold'

const MORE = { he: 'פרטים נוספים', en: 'More info', ru: 'Подробнее' } as const

const iconBtn =
  'inline-flex size-11 items-center justify-center rounded-full text-offwhite transition duration-150 hover:bg-white/15 hover:text-gold active:scale-95 active:bg-white/25 motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold'

export default function Footer() {
  const { t, locale, format } = useLanguage()
  const { openingHours: h } = siteInfo
  const [open, setOpen] = useState(false)
  const panelId = useId()
  // The first render must match the prerendered HTML, so the current year is applied after it.
  const [year, setYear] = useState(__BUILD_YEAR__)
  useEffect(() => setYear(new Date().getFullYear()), [])

  return (
    <footer className="bg-navy text-offwhite">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2">
        <div className="flex items-center gap-2.5">
          {/* White chip: the navy letters would vanish on the navy footer. */}
          <span className="shrink-0 rounded-md bg-white px-1.5 py-1">
            <Logo variant="mark" className="h-7 w-auto" />
          </span>
          <p className="text-base font-bold">{siteInfo.name[locale]}</p>
        </div>
        <div className="ms-auto flex items-center gap-1">
          <a className={iconBtn} href={telHref(siteInfo.phones.mobile)} aria-label={`${t.footer.mobile}: ${siteInfo.phones.mobile}`}>
            <Phone size={20} aria-hidden="true" />
          </a>
          <a className={iconBtn} href={whatsappHref(t.whatsapp.message)} target="_blank" rel="noopener noreferrer" aria-label={t.contactBar.whatsapp}>
            <WhatsAppIcon size={20} />
          </a>
          <a className={iconBtn} href={`mailto:${siteInfo.email}`} aria-label={`${t.footer.email}: ${siteInfo.email}`}>
            <Mail size={20} aria-hidden="true" />
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((o) => !o)}
            className="ms-2 inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-full px-3 text-sm font-medium transition duration-150 hover:bg-white/15 hover:text-gold active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {MORE[locale]}
            <ChevronDown size={18} aria-hidden="true" className={`transition-transform duration-250 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {/* Always in the DOM (crawlable); collapsed via grid rows, inert while closed. */}
      <div
        id={panelId}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-250 ease-out motion-reduce:transition-none ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-white/10">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-5 px-4 py-6 text-sm leading-snug lg:grid-cols-[1.1fr_1.3fr_1.3fr_1fr] lg:py-7">
            <div className="col-span-2 lg:col-span-1">
              <div className="mb-3 w-40 rounded-2xl bg-white p-3">
                <Logo variant="full" className="h-auto w-full" />
              </div>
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
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 px-4 max-md:pr-20 py-2 text-xs text-offwhite/70">
          <span>{format(t.footer.rights, { year })}</span>
          <div className="flex gap-4">
            <Link className={a} to={pathFor('accessibility', locale)}>{t.footer.accessibility}</Link>
            <Link className={a} to={pathFor('privacy', locale)}>{t.footer.privacy}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

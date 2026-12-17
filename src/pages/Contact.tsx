import { Clock, Mail, MapPin, Phone, Printer } from 'lucide-react'
import Seo from '../components/Seo'
import CtaBand from '../components/CtaBand'
import PageHeader from '../components/PageHeader'
import Photo from '../components/Photo'
import { PAGE_PHOTO } from '../content/innerPhotos'
import ServiceSelect from '../components/ServiceSelect'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { Field, NetlifyForm } from '../components/forms'
import { telHref, wazeHref, whatsappHref } from '../components/links'
import { Container, LinkButton, Section, cardCls } from '../components/ui'
import { PAGES } from '../content/pages'
import { siteInfo } from '../content/siteInfo'
import { useLanguage } from '../context/LanguageContext'

export default function Contact() {
  const { t, locale, format } = useLanguage()
  const p = PAGES[locale].contact
  const f = PAGES[locale].form
  const { phones, openingHours: h } = siteInfo
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(siteInfo.address.he)}&output=embed`
  const link = 'font-medium text-navy hover:text-gold-dark'

  const cards = [
    { icon: <Phone className="text-gold" aria-hidden="true" />, label: t.footer.mobile,
      body: <a dir="ltr" className={link} href={telHref(phones.mobile)}>{phones.mobile}</a> },
    { icon: <Phone className="text-gold" aria-hidden="true" />, label: t.footer.office,
      body: <a dir="ltr" className={link} href={telHref(phones.office)}>{phones.office}</a> },
    { icon: <span className="text-gold"><WhatsAppIcon size={24} /></span>, label: p.whatsapp,
      body: <a className={link} href={whatsappHref(t.whatsapp.message)} target="_blank" rel="noopener noreferrer">{phones.mobile}</a> },
    { icon: <Mail className="text-gold" aria-hidden="true" />, label: t.footer.email,
      body: <a className={`${link} break-all`} href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a> },
    { icon: <Printer className="text-gold" aria-hidden="true" />, label: t.footer.fax,
      body: <span dir="ltr" className="font-medium text-navy">{phones.fax}</span> },
    { icon: <Clock className="text-gold" aria-hidden="true" />, label: t.footer.hoursTitle,
      body: <span className="font-medium text-navy">{format(t.footer.hoursValue, { from: h.from, to: h.to })}</span> },
  ]

  return (
    <>
      <Seo title={p.metaTitle} description={p.metaDescription} crumbs={[{ routeId: 'contact' }]} />
      <PageHeader h1={p.h1} intro={p.intro} photo={<Photo name={PAGE_PHOTO.contact.name} alt={PAGE_PHOTO.contact.alt[locale]} sizes="(min-width: 1200px) 440px, 40vw" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-[0_8px_30px_rgba(1,35,80,0.12)]" />} />

      <section className="bg-white py-16 md:py-24">
        <Container>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <li key={i} className={`${cardCls} flex items-start gap-4`}>
              {c.icon}
              <div>
                <p className="text-sm text-ink/70">{c.label}</p>
                {c.body}
              </div>
            </li>
          ))}
          <li className={`${cardCls} flex items-start gap-4 sm:col-span-2 lg:col-span-3`}>
            <MapPin className="text-gold" aria-hidden="true" />
            <div>
              <p className="text-sm text-ink/70">{t.footer.address}</p>
              <p className="font-medium text-navy">{siteInfo.address[locale]}</p>
            </div>
          </li>
        </ul>

        <div className="mt-8 overflow-hidden rounded-2xl border border-navy/10">
          <iframe title={p.mapTitle} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full border-0" />
        </div>
        <div className="mt-4">
          <LinkButton href={wazeHref()} external variant="outline">{t.footer.waze}</LinkButton>
        </div>
      </Container>
      </section>

      <Section title={p.formTitle} tone="offwhite">
        <div className="max-w-2xl">
          <NetlifyForm name="contact">
            <Field idPrefix="contact" name="name" label={f.fullName} required />
            <Field idPrefix="contact" name="phone" type="tel" label={f.phone} required />
            <Field idPrefix="contact" name="email" type="email" label={f.email} optionalLabel={f.optional} />
            <ServiceSelect idPrefix="contact" />
            <Field idPrefix="contact" name="message" as="textarea" label={f.message} required />
          </NetlifyForm>
        </div>
      </Section>
      <CtaBand />
    </>
  )
}

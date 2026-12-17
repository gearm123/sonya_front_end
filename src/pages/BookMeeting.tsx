import { Phone } from 'lucide-react'
import Seo from '../components/Seo'
import CtaBand from '../components/CtaBand'
import PageHeader from '../components/PageHeader'
import Photo from '../components/Photo'
import { PAGE_PHOTO } from '../content/innerPhotos'
import ServiceSelect from '../components/ServiceSelect'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { CheckGroup, Field, NetlifyForm } from '../components/forms'
import { telHref, whatsappHref } from '../components/links'
import { LinkButton, Section } from '../components/ui'
import { PAGES } from '../content/pages'
import { siteInfo } from '../content/siteInfo'
import { useLanguage } from '../context/LanguageContext'

export default function BookMeeting() {
  const { t, locale } = useLanguage()
  const p = PAGES[locale].book
  const f = PAGES[locale].form
  const id = 'book'
  const entries = <T extends Record<string, string>>(o: T) =>
    Object.entries(o).map(([value, label]) => ({ value, label }))

  return (
    <>
      <Seo title={p.metaTitle} description={p.metaDescription} crumbs={[{ routeId: 'book-meeting' }]} />
      <PageHeader h1={p.h1} intro={p.intro} photo={<Photo name={PAGE_PHOTO.book.name} alt={PAGE_PHOTO.book.alt[locale]} sizes="(min-width: 1200px) 440px, 40vw" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-[0_8px_30px_rgba(1,35,80,0.12)]" />} />

      <Section title={p.h1} tone="white">
        <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
          <NetlifyForm name="book-meeting">
            <Field idPrefix={id} name="name" label={f.fullName} required />
            <Field idPrefix={id} name="phone" type="tel" label={f.phone} required />
            <Field idPrefix={id} name="email" type="email" label={f.email} optionalLabel={f.optional} />
            <ServiceSelect idPrefix={id} />
            <CheckGroup idPrefix={id} type="radio" name="meeting-type" legend={p.meetingType} options={entries(p.meetingTypes)} />
            <CheckGroup idPrefix={id} name="days" legend={p.days} options={entries(p.dayNames)} />
            <CheckGroup idPrefix={id} type="radio" name="time" legend={p.time} options={entries(p.times)} />
            <CheckGroup idPrefix={id} type="radio" name="preferred-language" legend={p.language} options={entries(p.languages)} />
            <Field idPrefix={id} name="notes" as="textarea" label={p.notes} optionalLabel={f.optional} />
          </NetlifyForm>

          <aside className="h-fit rounded-2xl border border-navy/10 bg-offwhite p-6">
            <h3 className="mb-2 text-lg font-bold text-navy">{p.fasterTitle}</h3>
            <p className="mb-5 text-ink/80">{p.fasterText}</p>
            <div className="flex flex-col gap-3">
              <LinkButton href={telHref(siteInfo.phones.mobile)} variant="outline">
                <Phone size={18} aria-hidden="true" /> <span dir="ltr">{siteInfo.phones.mobile}</span>
              </LinkButton>
              <LinkButton href={whatsappHref(t.whatsapp.message)} external variant="outline">
                <WhatsAppIcon size={18} /> {t.contactBar.whatsapp}
              </LinkButton>
            </div>
          </aside>
        </div>
      </Section>
      <CtaBand />
    </>
  )
}

import { SERVICES } from '../content/services'
import { PAGES } from '../content/pages'
import { useLanguage } from '../context/LanguageContext'
import { Field } from './forms'

/** Service select: option values are language-independent slugs. */
export default function ServiceSelect({ idPrefix }: { idPrefix: string }) {
  const { locale } = useLanguage()
  const f = PAGES[locale].form
  const options = [
    ...SERVICES.map((s) => ({ value: s.slug, label: s.text[locale].title })),
    { value: 'other', label: f.serviceOther },
  ]
  return <Field idPrefix={idPrefix} name="service" as="select" label={f.service} options={options} placeholder={f.servicePlaceholder} required />
}

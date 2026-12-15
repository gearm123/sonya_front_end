import Seo from '../components/Seo'
import CtaBand from '../components/CtaBand'
import FaqAccordion from '../components/FaqAccordion'
import PageHeader from '../components/PageHeader'
import { toAccordionFaqs } from '../components/faqUtils'
import { Section } from '../components/ui'
import { FAQ_GROUPS, FAQ_PAGE } from '../content/faq'
import { useLanguage } from '../context/LanguageContext'

export default function FaqPage() {
  const { t, locale } = useLanguage()
  const p = FAQ_PAGE[locale]
  return (
    <>
      <Seo title={p.metaTitle} description={p.metaDescription} faqs={FAQ_GROUPS.flatMap((g) => g.items).map((i) => i.text[locale])} />
      <PageHeader h1={p.h1} intro={p.intro} />
      {FAQ_GROUPS.map((group, i) => (
        <Section key={group.id} title={group.title[locale]} tone={i % 2 === 0 ? 'white' : 'offwhite'}>
          <FaqAccordion faqs={toAccordionFaqs(group.items, locale, t)} />
        </Section>
      ))}
      <CtaBand />
    </>
  )
}

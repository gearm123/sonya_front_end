import { Container, LinkButton } from './ui'
import WhatsAppIcon from './WhatsAppIcon'
import { whatsappHref } from './links'
import { useLanguage } from '../context/LanguageContext'
import { pathFor } from '../routes'

/** Closing call-to-action band, shared by Home and the service pages. */
export default function CtaBand() {
  const { t, locale } = useLanguage()
  const c = t.home.cta
  return (
    <section className="border-t-4 border-gold bg-navy py-16 text-center text-offwhite">
      <Container>
        <h2 className="text-2xl font-bold md:text-3xl">{c.title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-offwhite/80">{c.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <LinkButton to={pathFor('book-meeting', locale)} variant="gold">{c.book}</LinkButton>
          <LinkButton href={whatsappHref(t.whatsapp.message)} external variant="outlineLight">
            <WhatsAppIcon size={18} /> {c.whatsapp}
          </LinkButton>
        </div>
      </Container>
    </section>
  )
}

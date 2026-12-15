import { Link } from 'react-router-dom'
import type { Service, ServiceSlug } from '../content/services'
import { useLanguage } from '../context/LanguageContext'
import { pathFor } from '../routes'
import { ServiceIcon } from './Icons'
import { cardCls } from './ui'

export default function ServiceCard({ service }: { service: Service & { slug: ServiceSlug } }) {
  const { locale } = useLanguage()
  const { title, short } = service.text[locale]
  return (
    <Link to={pathFor(`service-${service.slug}` as const, locale)} className={`${cardCls} block h-full`}>
      <ServiceIcon name={service.icon} className="mb-4 text-gold" />
      <h3 className="mb-2 text-lg font-bold text-navy">{title}</h3>
      <p className="text-sm text-ink/80">{short}</p>
    </Link>
  )
}

import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { LABELS } from '../content/labels'
import type { Service, ServiceSlug } from '../content/services'
import { useLanguage } from '../context/LanguageContext'
import { pathFor } from '../routes'
import { ServiceIcon } from './Icons'
import { cardCls } from './ui'
import Photo from './Photo'
import { SERVICE_PHOTO } from '../content/innerPhotos'

export default function ServiceCard({ service, thumb = false }: { service: Service & { slug: ServiceSlug }; thumb?: boolean }) {
  const { locale } = useLanguage()
  const { title, short } = service.text[locale]
  return (
    <Link to={pathFor(`service-${service.slug}` as const, locale)} className={`${cardCls} group flex h-full flex-col`}>
      {thumb && (
        <Photo
          name={SERVICE_PHOTO[service.slug].name}
          alt={SERVICE_PHOTO[service.slug].alt[locale]}
          sizes="(min-width: 1200px) 360px, (min-width: 640px) 45vw, 100vw"
          className="mb-5 aspect-[16/10] w-full rounded-xl object-cover"
        />
      )}
      <span className="mb-4 flex size-11 items-center justify-center rounded-full bg-gold/12 text-gold">
        <ServiceIcon name={service.icon} className="size-[22px]" />
      </span>
      <h3 className="mb-2 text-lg font-extrabold text-navy">{title}</h3>
      <p className="text-sm text-ink/80">{short}</p>
      <span className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-medium text-gold-dark">
        {LABELS[locale].readMore}
        <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
      </span>
    </Link>
  )
}

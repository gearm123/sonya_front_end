import type { ComponentType } from 'react'
import { AREAS, type AreaSlug } from './content/areas'
import AreaPage from './pages/AreaPage'
import { SERVICES, type ServiceSlug } from './content/services'
import ServicesIndex from './pages/ServicesIndex'
import ServicePage from './pages/ServicePage'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import About from './pages/About'
import FaqPage from './pages/FaqPage'
import BookMeeting from './pages/BookMeeting'
import Certificates from './pages/Certificates'
import Contact from './pages/Contact'
import LegalPage from './pages/LegalPage'
import type { RouteId } from './routes'

export const ROUTE_COMPONENTS: Record<RouteId, ComponentType> = {
  home: Home,
  about: About,
  certificates: Certificates,
  services: ServicesIndex,
  faq: FaqPage,
  contact: Contact,
  'book-meeting': BookMeeting,
  accessibility: () => <LegalPage kind="accessibility" />,
  privacy: () => <LegalPage kind="privacy" />,
  notFound: NotFound,
  ...(Object.fromEntries(
    AREAS.map((a) => [`area-${a.slug}`, () => <AreaPage slug={a.slug} />]),
  ) as unknown as Record<`area-${AreaSlug}`, ComponentType>),
  ...(Object.fromEntries(
    SERVICES.map((svc) => [`service-${svc.slug}`, () => <ServicePage slug={svc.slug} />]),
  ) as unknown as Record<`service-${ServiceSlug}`, ComponentType>),
}

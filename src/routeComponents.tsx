import type { ComponentType } from 'react'
import { SERVICES, type ServiceSlug } from './content/services'
import ServicesIndex from './pages/ServicesIndex'
import ServicePage from './pages/ServicePage'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import About from './pages/About'
import BookMeeting from './pages/BookMeeting'
import Certificates from './pages/Certificates'
import Contact from './pages/Contact'
import LegalPage from './pages/LegalPage'
import PlaceholderPage from './pages/PlaceholderPage'
import type { RouteId } from './routes'

export const ROUTE_COMPONENTS: Record<RouteId, ComponentType> = {
  home: Home,
  about: About,
  certificates: Certificates,
  services: ServicesIndex,
  faq: () => <PlaceholderPage navKey="faq" />,
  contact: Contact,
  'book-meeting': BookMeeting,
  accessibility: () => <LegalPage kind="accessibility" />,
  privacy: () => <LegalPage kind="privacy" />,
  notFound: NotFound,
  ...(Object.fromEntries(
    SERVICES.map((svc) => [`service-${svc.slug}`, () => <ServicePage slug={svc.slug} />]),
  ) as unknown as Record<`service-${ServiceSlug}`, ComponentType>),
}
